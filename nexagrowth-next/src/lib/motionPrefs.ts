/** True when the visitor asked for less motion or less data. Call in the browser only. */
export function wantsStill() {
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return Boolean(conn?.saveData) || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
