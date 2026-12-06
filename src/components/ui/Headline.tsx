"use client";

import { useRef, type CSSProperties, type ElementType } from "react";
import { motion, useInView } from "framer-motion";
import clsx from "clsx";
import SelectionHighlight from "./SelectionHighlight";

type Segment = { text: string; em: boolean };

/** "Line one\nline *two*" → [[{line one}], [{line }, {two, em}]] */
export function parseHeadline(text: string): Segment[][] {
  return text.split("\n").map((line) =>
    line
      .split(/(\*[^*]+\*)/g)
      .filter(Boolean)
      .map((part) =>
        part.startsWith("*") && part.endsWith("*")
          ? { text: part.slice(1, -1), em: true }
          : { text: part, em: false },
      ),
  );
}

function Segments({ segments, play, delay }: { segments: Segment[]; play: boolean; delay: number }) {
  return (
    <>
      {segments.map((s, i) =>
        s.em ? (
          <SelectionHighlight key={i} play={play} delay={delay}>
            {s.text}
          </SelectionHighlight>
        ) : (
          <span key={i}>{s.text}</span>
        ),
      )}
    </>
  );
}

/**
 * Large thin headline with one italic-serif keyword (`*word*`) inside
 * selection handles, revealed line by line.
 *
 * `immediate` — above the fold: animates with pure CSS on first paint, so it
 * never waits for hydration (LCP-safe). Otherwise reveals on scroll with
 * Framer Motion.
 */
export default function Headline({
  text,
  as: Tag = "h2",
  className,
  immediate = false,
  delay = 0,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  immediate?: boolean;
  delay?: number;
}) {
  const lines = parseHeadline(text);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const lastDelay = delay + (lines.length - 1) * 0.12 + 0.35;

  return (
    <Tag ref={ref} className={clsx("display text-balance", className)}>
      {lines.map((segments, i) => (
        <span key={i} className="line-mask">
          {immediate ? (
            <span className="line-up" style={{ "--d": `${delay + i * 0.12}s` } as CSSProperties}>
              <Segments segments={segments} play delay={lastDelay} />
            </span>
          ) : (
            <motion.span
              className="block"
              initial={{ y: "104%", opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : undefined}
              transition={{ duration: 1.1, delay: delay + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              <Segments segments={segments} play={inView} delay={lastDelay} />
            </motion.span>
          )}
        </span>
      ))}
    </Tag>
  );
}
