"use client";

import { motion } from "motion/react";

interface BlurFadeProps {
  children: React.ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
  immediate?: boolean;
}

export function BlurFade({
  children,
  delay = 0,
  yOffset = 14,
  className,
  immediate = false,
}: BlurFadeProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: yOffset,
        filter: "blur(5px)",
      }}
      animate={
        immediate
          ? { opacity: 1, y: 0, filter: "blur(0px)" }
          : undefined
      }
      whileInView={
        immediate
          ? undefined
          : { opacity: 1, y: 0, filter: "blur(0px)" }
      }
      viewport={immediate ? undefined : { once: true, amount: 0.05 }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.23, 1, 0.32, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
