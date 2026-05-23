"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  topic: string;
  onEnd: () => void;
}

const RADIUS = 88;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function formatTime(secs: number): string {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function TimerScreen({ topic, onEnd }: Props) {
  const [duration, setDuration] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const onEndRef = useRef(onEnd);
  onEndRef.current = onEnd;

  useEffect(() => {
    if (duration === null) return;

    setTimeLeft(duration);
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          onEndRef.current();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [duration]);

  const progress = duration ? timeLeft / duration : 1;
  const dashOffset = CIRCUMFERENCE * (1 - progress);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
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
      <AnimatePresence mode="wait">
        {duration === null ? (
          /* Sub-state A: choose duration */
          <motion.div
            key="picker"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "2.5rem",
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
              <span
                style={{
                  color: "#444",
                  fontSize: "0.75rem",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                }}
              >
                Ton sujet
              </span>
              <h2
                style={{
                  fontFamily: "var(--font-display), serif",
                  fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
                  color: "var(--fg)",
                  lineHeight: 1.2,
                  maxWidth: "500px",
                }}
              >
                {topic}
              </h2>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "1rem",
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
                Durée
              </span>
              <div style={{ display: "flex", gap: "0.75rem" }}>
                {[60, 120, 180].map((secs) => (
                  <button
                    key={secs}
                    onClick={() => setDuration(secs)}
                    style={{
                      padding: "14px 22px",
                      border: "1.5px solid var(--border)",
                      borderRadius: "8px",
                      background: "transparent",
                      color: "var(--fg)",
                      fontSize: "1rem",
                      fontWeight: 500,
                      cursor: "pointer",
                      minWidth: "80px",
                      transition: "border-color 0.2s, color 0.2s, background 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "var(--accent)";
                      e.currentTarget.style.color = "var(--accent)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "var(--border)";
                      e.currentTarget.style.color = "var(--fg)";
                    }}
                  >
                    {secs / 60} min
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          /* Sub-state B: countdown */
          <motion.div
            key="countdown"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "2rem",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "0.5rem",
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
                Parle de
              </span>
              <h2
                style={{
                  fontFamily: "var(--font-display), serif",
                  fontSize: "clamp(1.2rem, 3vw, 1.9rem)",
                  color: "var(--fg)",
                  lineHeight: 1.2,
                  maxWidth: "400px",
                }}
              >
                {topic}
              </h2>
            </div>

            {/* Circular timer */}
            <div
              style={{
                position: "relative",
                width: "220px",
                height: "220px",
              }}
            >
              <svg
                width="220"
                height="220"
                viewBox="0 0 220 220"
                style={{ transform: "rotate(-90deg)" }}
              >
                <circle
                  cx="110"
                  cy="110"
                  r={RADIUS}
                  fill="none"
                  stroke="var(--card)"
                  strokeWidth="8"
                />
                <circle
                  cx="110"
                  cy="110"
                  r={RADIUS}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={CIRCUMFERENCE}
                  strokeDashoffset={dashOffset}
                  style={{ transition: "stroke-dashoffset 1s linear" }}
                />
              </svg>

              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--font-display), serif",
                  fontSize: "2.8rem",
                  color:
                    timeLeft <= 10 && timeLeft > 0
                      ? "var(--accent)"
                      : "var(--fg)",
                  letterSpacing: "-0.02em",
                  transition: "color 0.3s",
                }}
              >
                {formatTime(timeLeft)}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
