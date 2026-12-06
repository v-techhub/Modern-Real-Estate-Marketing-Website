"use client";

import { motion } from "motion/react";

interface SplitHeadingProps {
  lines: string[];
  as?: "h1" | "h2";
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function SplitHeading({
  lines,
  as = "h2",
  className = "",
  delay = 0,
  immediate = false,
}: SplitHeadingProps) {
  const Tag = as;

  return (
    <Tag className={className}>
      {lines.map((line, lineIdx) => (
        <span key={line} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className="block"
            initial={{ y: "100%", opacity: 0 }}
            animate={immediate ? { y: "0%", opacity: 1 } : undefined}
            whileInView={immediate ? undefined : { y: "0%", opacity: 1 }}
            viewport={immediate ? undefined : { once: true, amount: 0.05 }}
            transition={{
              duration: 0.6,
              delay: delay + lineIdx * 0.08,
              ease: [0.23, 1, 0.32, 1],
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
