"use client";

import { useEffect, useState, type CSSProperties } from "react";

// Festive season: shows from 1 Dec to 6 Jan, then hides itself automatically.
function isFestiveSeason(date: Date) {
  const month = date.getMonth(); // 0 = Jan, 11 = Dec
  const day = date.getDate();
  return month === 11 || (month === 0 && day <= 6);
}

type Flake = { left: number; size: number; duration: number; delay: number; drift: number; opacity: number };

export default function ChristmasTheme() {
  const [flakes, setFlakes] = useState<Flake[]>([]);

  useEffect(() => {
    if (!isFestiveSeason(new Date())) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const count = window.innerWidth < 768 ? 25 : 45;
    setFlakes(
      Array.from({ length: count }, () => ({
        left: Math.random() * 100,
        size: 3 + Math.random() * 5,
        duration: 9 + Math.random() * 10,
        delay: -Math.random() * 18,
        drift: -30 + Math.random() * 60,
        opacity: 0.4 + Math.random() * 0.5,
      }))
    );
  }, []);

  if (flakes.length === 0) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] overflow-hidden">
      <style>{`
        @keyframes rr-snowfall {
          0% { transform: translate3d(0, -10vh, 0); }
          100% { transform: translate3d(var(--rr-drift), 110vh, 0); }
        }
        @keyframes rr-twinkle {
          0%, 100% { opacity: 0.55; }
          50% { opacity: 1; }
        }
        @keyframes rr-sleigh {
          0% { transform: translateX(110vw); }
          45% { transform: translateX(-60vw); }
          100% { transform: translateX(-60vw); }
        }
        @keyframes rr-bob {
          0%, 100% { transform: translateY(0) rotate(-3deg); }
          50% { transform: translateY(-14px) rotate(2deg); }
        }
      `}</style>

      {/* Thin red and gold festive line along the top edge */}
      <div
        className="absolute inset-x-0 top-0 h-[3px]"
        style={{
          background:
            "repeating-linear-gradient(90deg, #C0392B 0 24px, #D4AF37 24px 48px, #1E7B3A 48px 72px)",
          animation: "rr-twinkle 3s ease-in-out infinite",
        }}
      />

      {/* Father Christmas and his reindeer flying across the screen */}
      <div
        className="absolute left-0 top-[14%] whitespace-nowrap"
        style={{ transform: "translateX(110vw)", animation: "rr-sleigh 30s linear 4s infinite" }}
      >
        <div
          className="flex items-end gap-1 drop-shadow-[0_0_10px_rgba(255,255,255,0.35)]"
          style={{ fontSize: "clamp(28px, 4vw, 52px)", animation: "rr-bob 2.4s ease-in-out infinite" }}
        >
          <span>🦌</span>
          <span>🦌</span>
          <span>🦌</span>
          <span className="relative ml-2">
            <span className="absolute -top-[0.55em] left-[0.2em]">🎅</span>
            <span>🛷</span>
          </span>
          <span className="ml-1 text-[0.5em] opacity-80">✨✨</span>
        </div>
      </div>

      {flakes.map((f, i) => (
        <span
          key={i}
          className="absolute top-0 rounded-full bg-white"
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            opacity: f.opacity,
            filter: "blur(0.5px)",
            "--rr-drift": `${f.drift}px`,
            animation: `rr-snowfall ${f.duration}s linear ${f.delay}s infinite`,
          } as CSSProperties}
        />
      ))}
    </div>
  );
}