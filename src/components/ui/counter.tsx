"use client";

import * as React from "react";
import {
  useInView,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { formatNumber } from "@/lib/utils";

/**
 * Animated count-up. Counts only once when scrolled into view; respects
 * prefers-reduced-motion by showing the final value immediately.
 */
export function Counter({
  value,
  prefix = "",
  suffix = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();

  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { duration: 1800, bounce: 0 });
  const [display, setDisplay] = React.useState(0);

  React.useEffect(() => {
    if (inView) motionValue.set(value);
  }, [inView, value, motionValue]);

  React.useEffect(() => {
    if (reduce) {
      setDisplay(value);
      return;
    }
    return spring.on("change", (latest) => setDisplay(Math.round(latest)));
  }, [spring, reduce, value]);

  return (
    <span ref={ref}>
      {prefix}
      {formatNumber(reduce ? value : display)}
      {suffix}
    </span>
  );
}
