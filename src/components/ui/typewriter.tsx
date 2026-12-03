import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";

interface TypewriterProps {
  text: string;
  /** Layout classes for the wrapper, e.g. "block sm:inline-block". */
  className?: string;
  caretClassName?: string;
  /** Set to false to hide the caret (for every word except the last). */
  caret?: boolean;
  /** Milliseconds per character. */
  charDuration?: number;
  /** Delay before typing starts, in milliseconds. */
  delay?: number;
}

/**
 * CSS-only typewriter. The full text is present in the server-rendered HTML
 * (clipped until the animation reveals it), so it is indexable, paints on the
 * first frame and needs no JavaScript.
 *
 * The element is decorative: give the parent heading an accessible name.
 */
export function Typewriter({
  text,
  className,
  caretClassName,
  caret = true,
  charDuration = 45,
  delay = 300,
}: TypewriterProps) {
  const steps = Array.from(text).length;
  const style = {
    "--type-steps": steps,
    "--type-duration": `${steps * charDuration}ms`,
    "--type-delay": `${delay}ms`,
  } as CSSProperties;

  return (
    <span className={cn("typewriter inline-block", className)} style={style} aria-hidden="true">
      <span className="typewriter-text">{text}</span>
      {caret ? <span className={cn("typewriter-caret", caretClassName)} /> : null}
    </span>
  );
}
