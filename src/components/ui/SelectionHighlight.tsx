import type { CSSProperties, ReactNode } from "react";
import clsx from "clsx";

const HANDLES = [
  { left: "0%", top: "8%" },
  { left: "100%", top: "8%" },
  { left: "0%", top: "100%" },
  { left: "100%", top: "100%" },
];

/**
 * Italic serif keyword inside a thin outline box with round corner handles,
 * like a selected element in Figma. The box draws itself in when `play`
 * turns true. Styles live in globals.css (.sel*).
 */
export default function SelectionHighlight({
  children,
  play = true,
  delay = 0,
  className,
}: {
  children: ReactNode;
  play?: boolean;
  delay?: number;
  className?: string;
}) {
  return (
    <span
      className={clsx("sel serif-italic", play && "sel-play", className)}
      style={{ "--sel-delay": `${delay}s` } as CSSProperties}
    >
      {children}
      <svg className="sel-box" aria-hidden preserveAspectRatio="none">
        <rect x="0" y="0" width="100%" height="100%" pathLength={1} vectorEffect="non-scaling-stroke" />
      </svg>
      {HANDLES.map((h, i) => (
        <span key={i} className="sel-handle" style={h} aria-hidden />
      ))}
    </span>
  );
}
