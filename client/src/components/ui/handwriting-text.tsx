import { useEffect, useState } from "react";

export interface HandwritingTextProps {
  text?: string;
  words?: string[];
  interval?: number;
  className?: string;
}

/**
 * A safe local handwriting accent. It intentionally falls back to a regular span,
 * unlike the reference implementation's runtime font parsing, so the app remains
 * readable if external font loading is unavailable.
 */
export function HandwritingText({ text, words, interval = 3200, className = "" }: HandwritingTextProps) {
  const [index, setIndex] = useState(0);
  const cycle = Boolean(words?.length);

  useEffect(() => {
    if (!cycle) return;
    const timer = window.setInterval(() => setIndex((value) => value + 1), interval);
    return () => window.clearInterval(timer);
  }, [cycle, interval]);

  const current = cycle ? words![index % words!.length] : text ?? "";
  return <span aria-label={current} className={`handwriting-accent inline-block ${className}`}>{current}</span>;
}

export default HandwritingText;
