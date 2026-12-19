"use client";

import { createContext, useContext } from "react";

type WakeValue = {
  awake: boolean;
  /** bumps each time the hero is "woken", so its entrance replays */
  cycle: number;
  sleep: () => void;
};

export const WakeContext = createContext<WakeValue>({ awake: true, cycle: 0, sleep: () => {} });

export function useWake() {
  return useContext(WakeContext);
}
