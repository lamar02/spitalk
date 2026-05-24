"use client";

import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  type MotionValue,
} from "framer-motion";
import { TOPICS } from "@/data/topics";

const ITEM_H = 110; // px — height per slot item
const REPEATS = 3;
const ALL = Array.from({ length: REPEATS }, () => [...TOPICS]).flat();

interface Props {
  onSpinEnd: (topic: string, index: number) => void;
}

// Separate component so useTransform hooks are valid (not called in a loop)
function SlotItem({
  topic,
  index,
  listY,
}: {
  topic: string;
  index: number;
  listY: MotionValue<number>;
}) {
  const distFromCenter = useTransform(listY, (currentY) => {
    const vh = typeof window !== "undefined" ? window.innerHeight : 800;
    const itemCenter = currentY + index * ITEM_H + ITEM_H / 2;
    return Math.abs(itemCenter - vh / 2);
  });

  const opacity = useTransform(
    distFromCenter,
    [0, ITEM_H * 0.5, ITEM_H * 2],
    [1, 0.28, 0.06]
  );
  const scale = useTransform(distFromCenter, [0, ITEM_H * 2], [1, 0.76]);

  return (
    <motion.div
      style={{
        height: ITEM_H,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 2.5rem",
        opacity,
        scale,
        transformOrigin: "center center",
      }}
    >
      <p
        style={{
          fontFamily: "var(--font-display), serif",
          fontSize: "clamp(1.4rem, 3.8vw, 2.6rem)",
          textAlign: "center",
          color: "var(--fg)",
          lineHeight: 1.25,
          maxWidth: "640px",
        }}
      >
        {topic}
      </p>
    </motion.div>
  );
}

export default function SpinWheel({ onSpinEnd }: Props) {
  const y = useMotionValue(0);

  useEffect(() => {
    const idx = Math.floor(Math.random() * TOPICS.length);
    // Land on 2nd repetition (index within bounds of REPEATS=3 list)
    const targetItemIndex = TOPICS.length * 2 + idx;

    // Start: item 0 centered in viewport
    const initY = window.innerHeight / 2 - ITEM_H / 2;
    // End: target item centered
    const targetY = initY - targetItemIndex * ITEM_H;

    y.set(initY);

    const controls = animate(y, targetY, {
      duration: 4.5,
      ease: [0.17, 0.67, 0.12, 0.99],
      onComplete: () =>
        setTimeout(() => onSpinEnd(TOPICS[idx], idx), 500),
    });

    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      style={{ position: "absolute", inset: 0, overflow: "hidden" }}
    >
      {/* Top gradient mask */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "42%",
          background:
            "linear-gradient(to bottom, var(--bg) 25%, transparent 100%)",
          zIndex: 10,
          pointerEvents: "none",
        }}
      />
      {/* Bottom gradient mask */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "42%",
          background:
            "linear-gradient(to top, var(--bg) 25%, transparent 100%)",
          zIndex: 10,
          pointerEvents: "none",
        }}
      />

      {/* Slot list — moves via y transform, no scroll container */}
      <motion.div
        style={{ y, position: "absolute", left: 0, right: 0, top: 0 }}
      >
        {ALL.map((topic, i) => (
          <SlotItem key={i} topic={topic} index={i} listY={y} />
        ))}
      </motion.div>
    </motion.div>
  );
}
