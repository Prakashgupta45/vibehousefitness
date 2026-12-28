import { motion } from "framer-motion";
import type { ReactNode } from "react";

export const ease = [0.2, 0.8, 0.2, 1] as const;

type Props = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
};

/** Fades and lifts content into place the first time it scrolls into view. */
export function Reveal({ children, delay = 0, y = 32, className }: Props) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

/** Headline lines that slide up from behind a mask. */
export function RevealLines({
  lines,
  className,
  as: Tag = "h2",
  id,
}: {
  lines: ReactNode[];
  className?: string;
  as?: "h2" | "h3" | "p";
  id?: string;
}) {
  return (
    <Tag className={className} id={id}>
      <motion.span
        className="block"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        transition={{ staggerChildren: 0.1 }}
      >
        {lines.map((line, i) => (
          <span key={i} className="-my-[0.04em] block overflow-hidden py-[0.04em]">
            <motion.span
              className="block"
              variants={{ hidden: { y: "110%" }, show: { y: 0 } }}
              transition={{ duration: 0.85, ease }}
            >
              {line}{" "}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
