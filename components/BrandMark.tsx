type BrandMarkProps = {
  size?: number;
  className?: string;
};

/**
 * The SleepyEyesRetro diagonal parallel-ribbon "S" monogram.
 * Inherits CSS theme colors so it adapts cleanly between day and night modes.
 */
export function BrandMark({ size = 24, className = "" }: BrandMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
    >
      <rect width="512" height="512" rx="112" fill="var(--ink)" />
      <g fill="var(--paper)">
        <path d="M 198 100 L 234 100 L 372 308 C 394 342, 392 412, 314 412 L 278 412 L 140 204 C 118 170, 120 100, 198 100 Z" />
        <path d="M 262 100 L 354 100 C 338 112, 336 128, 348 146 L 382 198 C 394 216, 392 238, 376 254 L 368 262 Z" />
        <path
          d="M 262 100 L 354 100 C 338 112, 336 128, 348 146 L 382 198 C 394 216, 392 238, 376 254 L 368 262 Z"
          transform="rotate(180 256 256)"
        />
      </g>
    </svg>
  );
}
