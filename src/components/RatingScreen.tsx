"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  topic: string;
  onReplay: () => void;
}

const FEEDBACK: Record<number, string> = {
  1: "Pas évident… mais tu l'as fait !",
  2: "Pas évident… mais tu l'as fait !",
  3: "Pas mal du tout !",
  4: "Excellent ! Tu kiffes ce sujet.",
  5: "Excellent ! Tu kiffes ce sujet.",
};

export default function RatingScreen({ topic, onReplay }: Props) {
  const [hovered, setHovered] = useState(0);
  const [selected, setSelected] = useState(0);

  const active = hovered || selected;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "2.5rem",
        padding: "2rem",
        textAlign: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.75rem",
        }}
      >
        <h2
          style={{
            fontFamily: "var(--font-display), serif",
            fontSize: "clamp(2rem, 6vw, 3.5rem)",
            lineHeight: 1.1,
            color: "var(--fg)",
          }}
        >
          C&apos;était comment ?
        </h2>
        <p style={{ color: "var(--muted)", fontSize: "0.95rem", maxWidth: "400px" }}>
          {topic}
        </p>
      </div>

      {/* Stars */}
      <div style={{ display: "flex", gap: "0.5rem" }}>
        {[1, 2, 3, 4, 5].map((star) => (
          <motion.button
            key={star}
            onClick={() => setSelected(star)}
            onHoverStart={() => setHovered(star)}
            onHoverEnd={() => setHovered(0)}
            whileHover={{ scale: 1.25 }}
            whileTap={{ scale: 0.88 }}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: "clamp(2rem, 6vw, 2.8rem)",
              color: star <= active ? "var(--accent)" : "#2a2a2a",
              transition: "color 0.15s",
              padding: "4px",
              lineHeight: 1,
            }}
          >
            ★
          </motion.button>
        ))}
      </div>

      {/* Feedback + replay */}
      <AnimatePresence>
        {selected > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "1.5rem",
            }}
          >
            <p
              style={{
                fontSize: "1.05rem",
                color: "var(--fg)",
                letterSpacing: "0.01em",
              }}
            >
              {FEEDBACK[selected]}
            </p>

            <motion.button
              onClick={onReplay}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              style={{
                padding: "14px 40px",
                background: "var(--accent)",
                border: "none",
                borderRadius: "8px",
                color: "#0d0d0d",
                fontSize: "1rem",
                fontWeight: 600,
                cursor: "pointer",
                letterSpacing: "0.04em",
              }}
            >
              Rejouer
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
