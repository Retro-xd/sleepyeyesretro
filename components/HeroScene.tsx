"use client";

import { useEffect, useRef, type KeyboardEvent, type PointerEvent } from "react";
import * as THREE from "three";

/**
 * The insomniac cube: a big cube built from small cubes, each drawn as a
 * cloud of square dots. Every few seconds a handful of the small cubes push
 * outward, turn a little, then slide back and rejoin the big cube. Move the
 * pointer across it to warp the dots nearest the cursor; drag (or use the
 * arrow keys) to turn it; it follows the lights.
 */
export function HeroScene() {
  const hostRef = useRef<HTMLDivElement>(null);
  const objectRef = useRef<THREE.Group | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const dragRef = useRef({ active: false, x: 0, y: 0 });
  const hoverRef = useRef(false);
  const redrawRef = useRef<() => void>(() => {});

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    // Pull the camera back so the assembled cube fills the same space it did
    // before, with spare room all around for the small cubes that push out.
    camera.position.set(0, 0, 7.1);

    // Fraction of the box added on every side for the canvas overflow.
    const OVERFLOW = 0.25;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.className = "pointer-events-none absolute";
    renderer.domElement.setAttribute("aria-hidden", "true");
    host.appendChild(renderer.domElement);

    const object = new THREE.Group();
    objectRef.current = object;
    scene.add(object);

    // Build the big cube from SUB x SUB x SUB cells, keeping only the outer
    // shell. Each small cube is a little box of square dots.
    const positions: number[] = [];
    const centers: number[] = [];
    const faceNormals: number[] = [];
    const SUB = 6;
    const EXTENT = 0.9;
    const cellSize = (EXTENT * 2) / SUB;
    const boxSize = cellSize * 0.86;
    const dotsPerEdge = 3;
    for (let ix = 0; ix < SUB; ix += 1) {
      for (let iy = 0; iy < SUB; iy += 1) {
        for (let iz = 0; iz < SUB; iz += 1) {
          const onSurface =
            ix === 0 || ix === SUB - 1 ||
            iy === 0 || iy === SUB - 1 ||
            iz === 0 || iz === SUB - 1;
          if (!onSurface) continue;
          const cx = -EXTENT + cellSize * (ix + 0.5);
          const cy = -EXTENT + cellSize * (iy + 0.5);
          const cz = -EXTENT + cellSize * (iz + 0.5);
          for (let axis = 0; axis < 3; axis += 1) {
            for (const sign of [-1, 1]) {
              for (let i = 0; i < dotsPerEdge; i += 1) {
                for (let j = 0; j < dotsPerEdge; j += 1) {
                  const a = ((i + 0.5) / dotsPerEdge - 0.5) * boxSize;
                  const b = ((j + 0.5) / dotsPerEdge - 0.5) * boxSize;
                  const local = [0, 0, 0];
                  local[axis] = sign * boxSize * 0.5;
                  local[(axis + 1) % 3] = a;
                  local[(axis + 2) % 3] = b;
                  positions.push(cx + local[0], cy + local[1], cz + local[2]);
                  centers.push(cx, cy, cz);
                  faceNormals.push(axis === 0 ? sign : 0, axis === 1 ? sign : 0, axis === 2 ? sign : 0);
                }
              }
            }
          }
        }
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute("aCenter", new THREE.Float32BufferAttribute(centers, 3));
    geometry.setAttribute("aNormal", new THREE.Float32BufferAttribute(faceNormals, 3));
    const uniforms = {
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(2, 2) },
      uHover: { value: 0 },
      uAspect: { value: 1 },
      uPixelRatio: { value: renderer.getPixelRatio() },
      uNight: { value: 0 },
      uMotion: { value: 1 },
      uOverflow: { value: 0 },
      uScale: { value: 1 },
    };
    const material = new THREE.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      vertexShader: `
        uniform float uTime;
        uniform float uHover;
        uniform float uAspect;
        uniform float uPixelRatio;
        uniform float uNight;
        uniform float uMotion;
        uniform float uOverflow;
        uniform float uScale;
        uniform vec2 uPointer;
        attribute vec3 aCenter;
        attribute vec3 aNormal;
        varying vec3 vColor;
        varying float vAlpha;
        varying float vWarp;

        float hash13(vec3 p) {
          p = fract(p * 0.1031);
          p += dot(p, p.zyx + 31.32);
          return fract((p.x + p.y) * p.z);
        }

        vec3 spinAround(vec3 v, vec3 axis, float angle) {
          float c = cos(angle);
          float s = sin(angle);
          return v * c + cross(axis, v) * s + axis * dot(axis, v) * (1.0 - c);
        }

        void main() {
          vec3 center = aCenter;
          vec3 local = position - center;

          // Groups of 2 x 2 x 2 small cubes leave and return together.
          vec3 cluster = floor((center + 0.9) / 0.6);
          vec3 clusterCenter = (cluster + 0.5) * 0.6 - 0.9;
          float clusterSeed = hash13(cluster * 1.7 + 2.3);
          float cubeSeed = hash13(center * 4.1 + 0.7);
          float spinSeed = hash13(center * 2.9 + 5.1);

          // One 7 second cycle per group, offset so groups take turns.
          // Up for a moment, hang, then settle back into the big cube.
          float cycle = fract(uTime / 8.0 + clusterSeed);
          float pulse = smoothstep(0.0, 0.12, cycle) * (1.0 - smoothstep(0.22, 0.38, cycle)) * uMotion;
          // Only some groups ever leave, so the cube keeps a steady core.
          pulse *= step(clusterSeed, 0.55);

          vec3 outward = normalize(clusterCenter + vec3(0.0001));
          float reach = 0.42 + 0.38 * cubeSeed;
          vec3 moved = center + outward * pulse * reach;

          // The group turns gently as one; each small cube adds a little of its own.
          vec3 axis = normalize(vec3(sin(clusterSeed * 6.283), cos(clusterSeed * 4.7), sin(clusterSeed * 9.1) + 0.6));
          vec3 turned = spinAround(local, axis, pulse * (0.2 + 0.3 * spinSeed));
          vec3 point = moved + turned;

          // Barely-there breathing while assembled.
          point += 0.008 * vec3(
            sin(uTime * 0.9 + center.y * 7.0),
            cos(uTime * 1.05 + center.x * 6.0),
            sin(uTime * 0.8 + center.z * 5.0)
          ) * uMotion;

          vec4 viewPosition = modelViewMatrix * vec4(point, 1.0);
          vec4 clipPosition = projectionMatrix * viewPosition;
          // Screen position is measured against the box the pointer moves in,
          // not the larger canvas that overhangs it.
          // The canvas is larger than the pointer's box by uOverflow on each
          // side, so shrink the pointer coordinate to match the box.
          vec2 screenPosition = clipPosition.xy / clipPosition.w / (1.0 + 2.0 * uOverflow);
          vec2 cursorDelta = screenPosition - uPointer;
          cursorDelta.x *= uAspect;
          float cursorField = exp(-dot(cursorDelta, cursorDelta) * 26.0) * uHover;
          viewPosition.xy += (vec2(-cursorDelta.y, cursorDelta.x) * 1.1 + cursorDelta * 0.4) * cursorField * 0.5;
          gl_Position = projectionMatrix * viewPosition;

          // Faces that point into the big cube stay invisible until their cube leaves.
          float exterior = step(0.0, dot(aNormal, normalize(center + vec3(0.0001))));
          float faceAlpha = mix(0.0, 1.0, max(exterior, smoothstep(0.04, 0.28, pulse)));

          float band = 0.5 + 0.5 * sin(point.x * 2.4 + point.y * 2.0 + uTime * 0.6 * uMotion);
          // Sizes follow the camera distance so the cube keeps its look at any zoom.
          float depthScale = 6.2 / max(1.0, -viewPosition.z);
          gl_PointSize = (2.15 + pulse * 0.95 + cursorField * 1.6) * uPixelRatio * depthScale * uScale;

          vec3 deep = mix(vec3(0.035, 0.04, 0.24), vec3(0.10, 0.12, 0.36), uNight);
          vec3 mid = mix(vec3(0.07, 0.15, 0.98), vec3(0.34, 0.45, 1.0), uNight);
          vec3 crest = mix(vec3(1.0, 0.68, 0.04), vec3(1.0, 0.82, 0.2), uNight);
          vec3 color = mix(deep, mid, band);
          float crestMix = clamp(pulse * 0.7 + cursorField * 1.25, 0.0, 1.0);
          color = mix(color, crest, crestMix);

          vColor = color;
          vAlpha = (0.68 + 0.3 * band) * faceAlpha;
          vWarp = cursorField;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vAlpha;
        varying float vWarp;

        void main() {
          vec2 square = abs(gl_PointCoord - vec2(0.5));
          float m = max(square.x, square.y);
          if (m > 0.5) discard;
          float edge = 1.0 - smoothstep(0.38, 0.5, m);
          vec3 color = vColor * (1.0 + vWarp * 0.3);
          gl_FragColor = vec4(color, vAlpha * edge);
          #include <colorspace_fragment>
        }
      `,
    });
    const mesh = new THREE.Points(geometry, material);
    mesh.frustumCulled = false;
    object.add(mesh);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    uniforms.uMotion.value = reduced ? 0 : 1;

    const draw = (time: number) => {
      const seconds = time / 1000;
      if (!reduced) uniforms.uTime.value = seconds;
      uniforms.uPointer.value.set(pointerRef.current.x, pointerRef.current.y);
      uniforms.uHover.value += ((hoverRef.current || dragRef.current.active ? 1 : 0) - uniforms.uHover.value) * (reduced ? 1 : 0.12);
      const targetNight = document.documentElement.dataset.night === "on" ? 1 : 0;
      uniforms.uNight.value += (targetNight - uniforms.uNight.value) * (reduced ? 1 : 0.07);
      if (!reduced && !dragRef.current.active) object.rotation.y += 0.0022;
      if (!reduced) {
        object.rotation.x = Math.sin(time * 0.00042) * 0.1;
        object.position.y = Math.sin(time * 0.0007) * 0.06;
      }
      renderer.render(scene, camera);
    };

    // The host's border box ignores the hover/active cursor changes, so the
    // canvas never jumps when the pointer enters or the box is scaled.
    const resizeObserver = new ResizeObserver(() => {
      const { width: w, height: h } = host.getBoundingClientRect();
      if (!w || !h) return;
      // The canvas is the size of the host plus OVERFLOW on every side. It is
      // absolutely positioned in the host (the 1:1 scene box), so the cube
      // sits centred in the box while cubes that push outward have room to
      // travel past it without being cut off at an edge.
      const over = Math.round(Math.min(w, h) * OVERFLOW);
      const canvasW = w + over * 2;
      const canvasH = h + over * 2;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(canvasW, canvasH, false);
      const canvas = renderer.domElement;
      canvas.style.position = "absolute";
      canvas.style.left = `${-over}px`;
      canvas.style.top = `${-over}px`;
      canvas.style.width = `${canvasW}px`;
      canvas.style.height = `${canvasH}px`;
      camera.aspect = canvasW / canvasH;
      camera.position.z = w < 380 ? 7.9 : 7.1;
      // On narrow screens the canvas overhangs almost to the viewport edge;
      // the cube stays small enough that a leaving group never touches it.
      uniforms.uScale.value = w < 380 ? 0.88 : 1.0;
      camera.updateProjectionMatrix();
      uniforms.uAspect.value = camera.aspect;
      uniforms.uOverflow.value = OVERFLOW;
      if (reduced) draw(2400);
    });
    resizeObserver.observe(host);

    let frame = 0;
    const animate = (time: number) => {
      frame = window.requestAnimationFrame(animate);
      draw(time);
    };
    if (reduced) {
      draw(2400);
      redrawRef.current = () => draw(2400);
    } else {
      frame = window.requestAnimationFrame(animate);
    }

    return () => {
      window.cancelAnimationFrame(frame);
      redrawRef.current = () => {};
      resizeObserver.disconnect();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
      objectRef.current = null;
    };
  }, []);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
      y: 1 - ((event.clientY - bounds.top) / bounds.height) * 2,
    };
    if (dragRef.current.active && objectRef.current) {
      objectRef.current.rotation.y += (event.clientX - dragRef.current.x) * 0.008;
      objectRef.current.rotation.x += (event.clientY - dragRef.current.y) * 0.008;
      dragRef.current.x = event.clientX;
      dragRef.current.y = event.clientY;
    }
    redrawRef.current();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const object = objectRef.current;
    if (!object) return;
    const step = 0.14;
    if (event.key === "ArrowLeft") object.rotation.y -= step;
    else if (event.key === "ArrowRight") object.rotation.y += step;
    else if (event.key === "ArrowUp") object.rotation.x -= step;
    else if (event.key === "ArrowDown") object.rotation.x += step;
    else return;
    event.preventDefault();
    hoverRef.current = true;
    redrawRef.current();
  };

  return (
    <div
      ref={hostRef}
      role="img"
      aria-label="Interactive 3D cube made of small square dots. Groups of small cubes push outward, then return to rejoin the cube. Move the pointer to warp it, drag or use the arrow keys to turn it."
      tabIndex={0}
      onPointerEnter={() => {
        hoverRef.current = true;
      }}
      onPointerDown={(event) => {
        hoverRef.current = true;
        dragRef.current = { active: true, x: event.clientX, y: event.clientY };
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={handlePointerMove}
      onPointerUp={() => {
        dragRef.current.active = false;
      }}
      onPointerCancel={() => {
        dragRef.current.active = false;
      }}
      onPointerLeave={() => {
        if (!dragRef.current.active) hoverRef.current = false;
      }}
      onBlur={() => {
        hoverRef.current = false;
      }}
      onKeyDown={handleKeyDown}
      className="relative h-full w-full cursor-grab touch-none overflow-visible outline-none focus-visible:ring-2 focus-visible:ring-accent active:cursor-grabbing"
    />
  );
}
