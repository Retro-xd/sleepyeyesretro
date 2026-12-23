"use client";

import { useEffect, useState } from "react";

const DEFAULT_NOTE = "Currently, at 2 a.m.";
const LATE_NIGHT_NOTE = "Wait, you’re awake right now too?";

export function LateNightNote() {
  const [text, setText] = useState(DEFAULT_NOTE);

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 0 && hour < 5) {
      const id = window.setTimeout(() => setText(LATE_NIGHT_NOTE), 0);
      return () => window.clearTimeout(id);
    }
  }, []);

  return (
    <p className="voice text-[1.05rem] italic" style={{ color: "var(--chalk-accent)" }}>
      {text}
    </p>
  );
}
