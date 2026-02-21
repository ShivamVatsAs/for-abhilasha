"use client";

import Link from "next/link";
import { useState } from "react";

const SUNFLOWER_DATA = [
    { quality: "Beautiful ✨", x: 8 },
    { quality: "Strong 💪", x: 22 },
    { quality: "Kind 💛", x: 36 },
    { quality: "Special 🌟", x: 50 },
    { quality: "Brave 🦁", x: 64 },
    { quality: "Radiant 🌻", x: 78 },
    { quality: "One of a Kind 💎", x: 92 },
];

export default function SunflowerGardenPage() {
    const [hoveredFlower, setHoveredFlower] = useState<number | null>(null);

    return (
        <main
            className="page-container bg-garden"
            style={{
                position: "relative",
                overflow: "hidden",
                justifyContent: "flex-start",
                paddingTop: "3rem",
            }}
        >
            {/* Sun */}
            <div className="garden-sun">☀️</div>

            {/* Clouds */}
            <Clouds />

            {/* Butterflies */}
            <Butterflies />

            {/* Title */}
            <h1
                className="fade-in"
                style={{
                    fontFamily: "var(--font-dancing), 'Dancing Script', cursive",
                    fontSize: "3.5rem",
                    fontWeight: 700,
                    color: "#3E2723",
                    textShadow: "0 2px 10px rgba(255, 200, 0, 0.3)",
                    zIndex: 5,
                }}
            >
                Abhilasha&apos;s Garden
            </h1>
            <p
                className="fade-in fade-in-delay-1"
                style={{
                    fontFamily: "var(--font-dancing), 'Dancing Script', cursive",
                    fontSize: "1.3rem",
                    color: "#5D4037",
                    zIndex: 5,
                    marginBottom: "1rem",
                }}
            >
                Each sunflower holds something special about you 🌻
            </p>

            {/* Ground */}
            <div className="garden-ground" />

            {/* Sunflowers */}
            {SUNFLOWER_DATA.map((flower, i) => (
                <div
                    key={i}
                    className="garden-sunflower"
                    style={{
                        left: `${flower.x}%`,
                        transform: `translateX(-50%)`,
                        animationDelay: `${i * 0.3}s`,
                    }}
                    onMouseEnter={() => setHoveredFlower(i)}
                    onMouseLeave={() => setHoveredFlower(null)}
                    onClick={() => setHoveredFlower(hoveredFlower === i ? null : i)}
                >
                    {/* Quality bubble */}
                    <div
                        className="quality-bubble"
                        style={{
                            transform: hoveredFlower === i
                                ? "translateX(-50%) scale(1)"
                                : "translateX(-50%) scale(0)",
                        }}
                    >
                        {flower.quality}
                    </div>

                    {/* Flower head */}
                    <div
                        className="flower-head"
                        style={{
                            animationDelay: `${i * 0.5}s`,
                        }}
                    >
                        🌻
                    </div>

                    {/* Stem */}
                    <div
                        className="stem"
                        style={{
                            height: `${80 + Math.random() * 60}px`,
                            animationDelay: `${i * 0.4}s`,
                            animationDuration: `${3 + Math.random() * 2}s`,
                        }}
                    />

                    {/* Leaves */}
                    <span
                        className="leaf"
                        style={{
                            top: "50%",
                            left: "-14px",
                            transform: "rotate(-30deg)",
                            animationDelay: `${i * 0.3}s`,
                        }}
                    >
                        🍃
                    </span>
                    <span
                        className="leaf"
                        style={{
                            top: "65%",
                            right: "-14px",
                            transform: "rotate(30deg) scaleX(-1)",
                            animationDelay: `${i * 0.3 + 0.5}s`,
                        }}
                    >
                        🍃
                    </span>
                </div>
            ))}

            {/* Grass tufts */}
            <GrassTufts />

            {/* Nav */}
            <div
                style={{
                    position: "fixed",
                    bottom: "2rem",
                    display: "flex",
                    gap: "1rem",
                    zIndex: 10,
                }}
            >
                <Link
                    href="/stars-for-you"
                    className="nav-btn"
                    style={{
                        background: "linear-gradient(135deg, rgba(255,255,255,0.8), rgba(255,255,255,0.6))",
                        color: "#5D4037",
                        boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
                        fontSize: "1.1rem",
                        padding: "0.8rem 1.8rem",
                    }}
                >
                    ← Back
                </Link>
                <Link
                    href="/letter"
                    className="nav-btn"
                    style={{
                        background: "linear-gradient(135deg, #F4A900, #e6950a, #FF6B9D)",
                    }}
                >
                    Read My Letter 💌
                </Link>
            </div>
        </main>
    );
}

function Clouds() {
    const clouds = [
        { top: "5%", delay: "0s", duration: "35s", size: "4rem", opacity: 0.8 },
        { top: "12%", delay: "10s", duration: "45s", size: "3rem", opacity: 0.6 },
        { top: "8%", delay: "20s", duration: "40s", size: "3.5rem", opacity: 0.7 },
    ];

    return (
        <>
            {clouds.map((c, i) => (
                <div
                    key={i}
                    className="cloud"
                    style={{
                        top: c.top,
                        animationDelay: c.delay,
                        animationDuration: c.duration,
                        fontSize: c.size,
                        opacity: c.opacity,
                    }}
                >
                    ☁️
                </div>
            ))}
        </>
    );
}

function Butterflies() {
    const butterflies = [
        { top: "25%", left: "15%", delay: "0s", duration: "8s" },
        { top: "35%", left: "60%", delay: "3s", duration: "10s" },
        { top: "20%", left: "40%", delay: "6s", duration: "7s" },
    ];

    return (
        <>
            {butterflies.map((b, i) => (
                <div
                    key={i}
                    className="butterfly"
                    style={{
                        top: b.top,
                        left: b.left,
                        animationDelay: b.delay,
                        animationDuration: b.duration,
                    }}
                >
                    🦋
                </div>
            ))}
        </>
    );
}

function GrassTufts() {
    const tufts = Array.from({ length: 12 }, (_, i) => ({
        left: `${5 + i * 8 + Math.random() * 5}%`,
        bottom: `${22 + Math.random() * 5}%`,
        size: `${1.2 + Math.random() * 0.8}rem`,
    }));

    return (
        <>
            {tufts.map((t, i) => (
                <span
                    key={i}
                    style={{
                        position: "absolute",
                        left: t.left,
                        bottom: t.bottom,
                        fontSize: t.size,
                        zIndex: 2,
                        pointerEvents: "none",
                    }}
                >
                    🌿
                </span>
            ))}
        </>
    );
}
