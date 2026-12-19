"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const secretCode = "sleep";
const secretMessage = "You found the little light under the door.";
const consoleMessage = `SleepyEyesRetro console

${secretMessage}

Hidden switch: type "sleep" or press L.`;

function isTypingTarget(target: EventTarget | null) {
 if (!(target instanceof HTMLElement)) return false;
 const tag = target.tagName.toLowerCase();
 return tag === "input" || tag === "textarea" || tag === "select" || target.isContentEditable;
}

export function NightSecrets() {
 const [found, setFound] = useState(false);
 const [notice, setNotice] = useState(false);
 const buffer = useRef("");
 const noticeTimer = useRef<number | null>(null);

 const showNotice = useCallback(() => {
 setFound(true);
 setNotice(true);
 if (noticeTimer.current) window.clearTimeout(noticeTimer.current);
 noticeTimer.current = window.setTimeout(() => setNotice(false), 4200);
 }, []);

 useEffect(() => {
 const onKey = (event: globalThis.KeyboardEvent) => {
 if (found || event.repeat || event.metaKey || event.ctrlKey || event.altKey || isTypingTarget(event.target)) return;

 if (event.key.toLowerCase() === "l") {
 event.preventDefault();
 showNotice();
 return;
 }

 if (!/^[a-z]$/i.test(event.key)) {
 buffer.current = "";
 return;
 }

 buffer.current = `${buffer.current}${event.key.toLowerCase()}`.slice(-secretCode.length);
 if (buffer.current === secretCode) showNotice();
 };

 const onNight = () => {
 if (found) showNotice();
 };

 window.addEventListener("keydown", onKey);
 window.addEventListener("sleep:start", onNight);
 return () => {
 window.removeEventListener("keydown", onKey);
 window.removeEventListener("sleep:start", onNight);
 };
 }, [found, showNotice]);

 useEffect(() => {
 if (process.env.NODE_ENV !== "development") return;
 const timer = window.setTimeout(() => {
 console.log(`%c${consoleMessage}`, "font-family: ui-monospace, SFMono-Regular, Menlo, monospace; color: #2438ff; font-size: 12px; line-height: 1.5");
 }, 500);
 return () => window.clearTimeout(timer);
 }, []);

 useEffect(() => {
 return () => {
 if (noticeTimer.current) window.clearTimeout(noticeTimer.current);
 };
 }, []);

 return (
 <div className="night-secret-ui" data-found={found ? "on" : "off"} aria-live="polite">
 <span className="sr-only">{found ? secretMessage : ""}</span>
 <div className="night-note" data-visible={notice ? "on" : "off"} aria-hidden="true">
 <span>{secretMessage}</span>
 </div>
 <button
 type="button"
 className="night-moon"
 data-visible={found ? "on" : "off"}
 onClick={showNotice}
 aria-label="Show the hidden night note"
 tabIndex={found ? 0 : -1}
 >
 <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
 <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
 </svg>
 </button>
 </div>
 );
}