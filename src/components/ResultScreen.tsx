"use client";

import { motion } from "framer-motion";
import { SEGMENT_COLORS } from "@/data/topics";

interface Props {
  topic: string;
  topicIndex: number;
  onRespin: () => void;
  onStart: () => void;
}

export default function ResultScreen({
  topic,
  topicIndex,
  onRespin,
  onStart,
}: Props) {
  const color = SEGMENT_COLORS[topicIndex % SEGMENT_COLORS.length];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: 16 }}
      transition={{ duration: 0.45 }}
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "3rem",
        padding: "2rem",
        textAlign: "center",
      }}
    >
      {/* Topic */}
      <motion.div
        initial={{ scale: 0.82, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.55, ease: [0.34, 1.56, 0.64, 1] }}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "1.25rem",
          maxWidth: "640px",
        }}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 56 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          style={{
            height: "4px",
            background: color,
            borderRadius: "2px",
          }}
        />
        <h2
          style={{
            fontFamily: "var(--font-display), serif",
            fontSize: "clamp(1.9rem, 5.5vw, 3.8rem)",
            lineHeight: 1.1,
            color: "var(--fg)",
          }}
        >
          {topic}
        </h2>
      </motion.div>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.45 }}
        style={{ display: "flex", gap: "1rem" }}
      >
        <button
          onClick={onRespin}
          style={{
            padding: "13px 26px",
            border: "1.5px solid var(--border)",
            borderRadius: "8px",
            background: "transparent",
            color: "var(--muted)",
            fontSize: "0.95rem",
            cursor: "pointer",
            letterSpacing: "0.02em",
            transition: "border-color 0.2s, color 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "#666";
            e.currentTarget.style.color = "var(--fg)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "var(--border)";
            e.currentTarget.style.color = "var(--muted)";
          }}
        >
          🔄 Relancer
        </button>

        <button
          onClick={onStart}
          style={{
            padding: "13px 26px",
            border: "none",
            borderRadius: "8px",
            background: "var(--accent)",
            color: "#0d0d0d",
            fontSize: "0.95rem",
            fontWeight: 600,
            cursor: "pointer",
            letterSpacing: "0.02em",
            transition: "opacity 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
        >
          ▶ Commencer
        </button>
      </motion.div>
    </motion.div>
  );
}
