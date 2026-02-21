"use client";

import Link from "next/link";

export default function GatewayPage() {
  return (
    <main
      className="page-container bg-gateway-pink"
      style={{ gap: "1rem", position: "relative", overflow: "hidden" }}
    >
      {/* Floating pink hearts background */}
      <FloatingPinkHearts />

      {/* Large pulsating heart */}
      <Link
        href="/heart-tree"
        className="fade-in"
        style={{
          textDecoration: "none",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem",
          zIndex: 2,
        }}
      >
        <span
          className="big-heart-pulse"
          style={{
            fontSize: "6rem",
            color: "#c0392b",
            filter: "drop-shadow(0 0 20px rgba(192, 57, 43, 0.4))",
          }}
        >
          ❤️
        </span>
        <span
          className="fade-in fade-in-delay-2"
          style={{
            fontFamily: "var(--font-dancing), 'Dancing Script', cursive",
            fontSize: "1.4rem",
            color: "#c0392b",
            letterSpacing: "0.5px",
            textDecoration: "underline",
            textDecorationColor: "rgba(192, 57, 43, 0.4)",
            textUnderlineOffset: "4px",
          }}
        >
          click here
        </span>
      </Link>
    </main>
  );
}

function FloatingPinkHearts() {
  const hearts = Array.from({ length: 20 }, (_, i) => ({
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 10}s`,
    duration: `${10 + Math.random() * 15}s`,
    size: `${1.5 + Math.random() * 2}rem`,
    emoji: ["💗", "💕", "🩷", "💖", "🌸"][Math.floor(Math.random() * 5)],
  }));

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 1,
        overflow: "hidden",
      }}
    >
      {hearts.map((h, i) => (
        <span
          key={i}
          className="pink-heart-float"
          style={{
            left: h.left,
            animationDelay: h.delay,
            animationDuration: h.duration,
            fontSize: h.size,
          }}
        >
          {h.emoji}
        </span>
      ))}
    </div>
  );
}
