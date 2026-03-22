"use client";

import { motion } from "framer-motion";
import type { ElementType } from "react";

type StaggeredTextProps = {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  splitBy?: "word" | "letter";
};

export default function StaggeredText({
  text,
  as: Tag = "h2",
  className,
  delay = 0,
  splitBy = "word",
}: StaggeredTextProps) {
  const tokens = splitBy === "letter" ? [...text] : text.split(" ");

  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden
        className="inline-block"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-40px" }}
        variants={{
          hidden: {},
          show: {
            transition: {
              delayChildren: delay,
              staggerChildren: splitBy === "letter" ? 0.018 : 0.06,
            },
          },
        }}
      >
        {tokens.map((token, index) => (
          <motion.span
            key={`${token}-${index}`}
            className="inline-block"
            variants={{
              hidden: { opacity: 0, y: "0.7em" },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
              },
            }}
          >
            {token}
            {splitBy === "word" && index < tokens.length - 1 ? "\u00A0" : null}
          </motion.span>
        ))}
      </motion.span>
    </Tag>
  );
}
