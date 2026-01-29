"use client";

import { useMemo } from "react";

const CONFETTI_COUNT = 80;
const COLORS = ["#7DF9FF", "#00FFFF", "#FFFFFF"];

export function Confetti() {
  const pieces = useMemo(() => {
    return Array.from({ length: CONFETTI_COUNT }).map((_, i) => {
      const style: React.CSSProperties = {
        left: `${Math.random() * 100}%`,
        animation: `confetti-fall ${
          Math.random() * 2 + 3
        }s ${Math.random() * 2}s linear forwards`,
        backgroundColor: COLORS[Math.floor(Math.random() * COLORS.length)],
        width: `${Math.random() * 8 + 8}px`,
        height: `${Math.random() * 5 + 5}px`,
        opacity: 0,
      };
      return <div key={i} className="confetti-piece" style={style} />;
    });
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-50 overflow-hidden"
    >
      {pieces}
    </div>
  );
}
