"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import HomeScreen from "@/components/HomeScreen";
import SpinWheel from "@/components/SpinWheel";
import ResultScreen from "@/components/ResultScreen";
import TimerScreen from "@/components/TimerScreen";
import RatingScreen from "@/components/RatingScreen";

type Screen = "home" | "spinning" | "result" | "timer" | "rating";

export default function Page() {
  const [screen, setScreen] = useState<Screen>("home");
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  const handleSpinEnd = (topic: string, index: number) => {
    setSelectedTopic(topic);
    setSelectedIndex(index);
    setScreen("result");
  };

  return (
    <main
      className="relative h-full w-full overflow-hidden"
      style={{
        background: "var(--bg)",
        fontFamily: "var(--font-body), sans-serif",
      }}
    >
      <AnimatePresence mode="wait">
        {screen === "home" && (
          <HomeScreen key="home" onSpin={() => setScreen("spinning")} />
        )}
        {screen === "spinning" && (
          <SpinWheel key="spinning" onSpinEnd={handleSpinEnd} />
        )}
        {screen === "result" && selectedTopic !== null && (
          <ResultScreen
            key="result"
            topic={selectedTopic}
            topicIndex={selectedIndex}
            onRespin={() => setScreen("spinning")}
            onStart={() => setScreen("timer")}
          />
        )}
        {screen === "timer" && selectedTopic !== null && (
          <TimerScreen
            key="timer"
            topic={selectedTopic}
            onEnd={() => setScreen("rating")}
          />
        )}
        {screen === "rating" && selectedTopic !== null && (
          <RatingScreen
            key="rating"
            topic={selectedTopic}
            onReplay={() => {
              setSelectedTopic(null);
              setScreen("home");
            }}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
