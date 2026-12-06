"use client";

import { motion } from "framer-motion";
import clsx from "clsx";
import { pad2 } from "@/config/products";

export type Row = { title: string; description?: string };

/**
 * 01. / 02. / 03. rows with hairline dividers. On hover the row brightens and
 * slides slightly. Stacks cleanly on phones.
 */
export default function NumberedRows({
  rows,
  start = 1,
  className,
  size = "md",
}: {
  rows: Row[];
  start?: number;
  className?: string;
  size?: "md" | "lg";
}) {
  return (
    <ol className={clsx("border-t border-hairline", className)}>
      {rows.map((row, i) => (
        <motion.li
          key={row.title}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-6% 0px" }}
          transition={{ duration: 0.8, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="group border-b border-hairline"
        >
          <div className="grid grid-cols-[3rem_1fr] gap-x-4 gap-y-2 py-7 text-muted transition-[color,transform] duration-500 ease-out-expo group-hover:translate-x-1.5 group-hover:text-silver sm:grid-cols-[5rem_minmax(0,1fr)_minmax(0,1.1fr)] sm:gap-x-8 sm:py-9">
            <span className="micro pt-2 text-faint transition-colors group-hover:text-steel-300">
              {pad2(start + i)}.
            </span>
            <h3
              className={clsx(
                "display text-silver/85 transition-colors group-hover:text-white",
                size === "lg" ? "text-3xl sm:text-4xl" : "text-2xl sm:text-[1.75rem]",
              )}
            >
              {row.title}
            </h3>
            {row.description && (
              <p className="col-start-2 max-w-md text-[0.95rem] leading-relaxed sm:col-start-3 sm:pt-1.5">
                {row.description}
              </p>
            )}
          </div>
        </motion.li>
      ))}
    </ol>
  );
}
