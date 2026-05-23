"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";

interface Props {
  onSpin: () => void;
}

export default function HomeScreen({ onSpin }: Props) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        e.preventDefault();
        onSpin();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onSpin]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.5 }}
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "2.5rem",
        padding: "1.5rem",
        textAlign: "center",
      }}
    >
      <motion.h1
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{
          fontFamily: "var(--font-display), serif",
          fontSize: "clamp(4rem, 12vw, 9rem)",
          lineHeight: 1,
          letterSpacing: "-0.02em",
          color: "var(--fg)",
        }}
      >
        Spin<span style={{ color: "var(--accent)" }}>Talk</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        style={{
          fontSize: "clamp(1rem, 2.5vw, 1.2rem)",
          color: "var(--muted)",
          letterSpacing: "0.01em",
        }}
      >
        Trouve un sujet. Parle. C&apos;est tout.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.55 }}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.75rem",
        }}
      >
        <span
          style={{
            color: "#444",
            fontSize: "0.75rem",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          Appuie sur
        </span>

        <motion.div
          animate={{
            scale: [1, 1.05, 1],
            opacity: [0.65, 1, 0.65],
            boxShadow: [
              "0 0 0px rgba(245,166,35,0)",
              "0 0 16px rgba(245,166,35,0.25)",
              "0 0 0px rgba(245,166,35,0)",
            ],
          }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          onClick={onSpin}
          style={{
            cursor: "pointer",
            border: "1.5px solid var(--accent)",
            borderRadius: "8px",
            padding: "10px 36px",
            color: "var(--accent)",
            fontSize: "0.85rem",
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            fontWeight: 500,
            userSelect: "none",
          }}
        >
          Espace
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
