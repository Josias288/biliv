"use client";

import type { MouseEvent, ReactNode } from "react";
import { motion, useMotionValue, useSpring, type HTMLMotionProps } from "framer-motion";

type MagneticButtonProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
} & HTMLMotionProps<"a">;

export default function MagneticButton({
  children,
  className,
  strength = 18,
  onMouseMove,
  onMouseLeave,
  ...props
}: MagneticButtonProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 240, damping: 18, mass: 0.2 });
  const springY = useSpring(y, { stiffness: 240, damping: 18, mass: 0.2 });

  const handleMouseMove = (event: MouseEvent<HTMLAnchorElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const halfX = rect.width / 2;
    const halfY = rect.height / 2;
    const offsetX = event.clientX - rect.left - halfX;
    const offsetY = event.clientY - rect.top - halfY;

    x.set((offsetX / halfX) * strength);
    y.set((offsetY / halfY) * strength);
    onMouseMove?.(event);
  };

  const handleMouseLeave = (event: MouseEvent<HTMLAnchorElement>) => {
    x.set(0);
    y.set(0);
    onMouseLeave?.(event);
  };

  return (
    <motion.a
      {...props}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      {children}
    </motion.a>
  );
}
