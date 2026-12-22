"use client";
import { useSyncExternalStore } from "react";

const BASE_YEAR = 2026;
const subscribe = () => () => {};

/** Server renders the base year; the visitor's clock takes over after hydration. */
export default function CopyrightYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => Math.max(BASE_YEAR, new Date().getFullYear()),
    () => BASE_YEAR
  );
  return <>{year}</>;
}
