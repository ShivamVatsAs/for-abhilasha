"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const SPECIAL_DATE = new Date("2024-08-01T00:00:00");

const HEART_COLORS = [
    "#FF6B9D", "#FF8FAB", "#FFB6C1", "#FF4081", "#E91E63",
    "#FF7043", "#FF9800", "#FFB74D", "#FFCC02", "#FFF176",
    "#F06292", "#EC407A", "#FF5252", "#FF8A80", "#FFD54F",
    "#FF80AB", "#FF4081", "#F48FB1", "#CE93D8", "#BA68C8",
];

function generateHeartPositions() {
    const hearts: { x: number; y: number; color: string; size: number; delay: number; duration: number }[] = [];
    const centerX = 140;
    const centerY = 120;

    for (let i = 0; i < 100; i++) {
        const angle = Math.random() * Math.PI * 2;
        const t = angle;
        const heartX = 16 * Math.pow(Math.sin(t), 3);
        const heartY = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));

        const scale = 7.5 + Math.random() * 2;
        const jitter = (Math.random() - 0.5) * 20;
        const jitterY = (Math.random() - 0.5) * 20;

        hearts.push({
            x: centerX + heartX * scale + jitter,
            y: centerY + heartY * scale - 40 + jitterY,
            color: HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)],
            size: 0.6 + Math.random() * 0.8,
            delay: Math.random() * 3,
            duration: 2 + Math.random() * 3,
        });
    }

    return hearts;
}

export default function HeartTreePage() {
    const [elapsed, setElapsed] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    const [hearts] = useState(() => generateHeartPositions());

    useEffect(() => {
        function updateTimer() {
            const now = new Date();
            const diff = now.getTime() - SPECIAL_DATE.getTime();
            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
            const minutes = Math.floor((diff / (1000 * 60)) % 60);
            const seconds = Math.floor((diff / 1000) % 60);
            setElapsed({ days, hours, minutes, seconds });
        }

        updateTimer();
        const interval = setInterval(updateTimer, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <main
            className="page-container bg-navy"
            style={{ gap: "2rem", position: "relative", overflow: "hidden" }}
        >
            {/* Stars background */}
            <StarsBackground />

            {/* Rising hearts */}
            <RisingHearts />

            {/* Heart Tree */}
            <div className="fade-in" style={{ zIndex: 2 }}>
                <div className="heart-tree-container">
                    <div className="tree-trunk" />
                    <div className="tree-crown">
                        {hearts.map((h, i) => (
                            <span
                                key={i}
                                className="tree-heart"
                                style={{
                                    left: `${h.x}px`,
                                    top: `${h.y}px`,
                                    color: h.color,
                                    fontSize: `${h.size}rem`,
                                    animationDelay: `${h.delay}s`,
                                    animationDuration: `${h.duration}s`,
                                }}
                            >
                                ♥
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Message */}
            <p
                className="fade-in fade-in-delay-1"
                style={{
                    fontFamily: "var(--font-dancing), 'Dancing Script', cursive",
                    fontSize: "1.5rem",
                    color: "rgba(255,255,255,0.7)",
                    zIndex: 2,
                }}
            >
                The sunflower and the stars have been together for...
            </p>

            {/* Countdown */}
            <div className="countdown-container fade-in fade-in-delay-2" style={{ zIndex: 2 }}>
                <div className="countdown-box">
                    <span className="countdown-value">{elapsed.days}</span>
                    <span className="countdown-label">days</span>
                </div>
                <div className="countdown-box">
                    <span className="countdown-value">{String(elapsed.hours).padStart(2, "0")}</span>
                    <span className="countdown-label">hours</span>
                </div>
                <div className="countdown-box">
                    <span className="countdown-value">{String(elapsed.minutes).padStart(2, "0")}</span>
                    <span className="countdown-label">minutes</span>
                </div>
                <div className="countdown-box">
                    <span className="countdown-value">{String(elapsed.seconds).padStart(2, "0")}</span>
                    <span className="countdown-label">seconds</span>
                </div>
            </div>

            {/* Nav */}
            <Link href="/stars-for-you" className="nav-btn fade-in fade-in-delay-3" style={{ zIndex: 2 }}>
                Explore the Stars ✨
            </Link>
        </main>
    );
}

function StarsBackground() {
    const stars = Array.from({ length: 60 }, (_, i) => ({
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        delay: `${Math.random() * 5}s`,
        duration: `${2 + Math.random() * 4}s`,
        size: `${1 + Math.random() * 2}px`,
    }));

    return (
        <div className="stars-container">
            {stars.map((s, i) => (
                <span
                    key={i}
                    className="star"
                    style={{
                        left: s.left,
                        top: s.top,
                        animationDelay: s.delay,
                        animationDuration: s.duration,
                        width: s.size,
                        height: s.size,
                    }}
                />
            ))}
        </div>
    );
}

function RisingHearts() {
    const particles = Array.from({ length: 15 }, (_, i) => ({
        left: `${35 + Math.random() * 30}%`,
        delay: `${Math.random() * 8}s`,
        duration: `${6 + Math.random() * 6}s`,
        size: `${0.6 + Math.random() * 0.6}rem`,
        color: HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)],
    }));

    return (
        <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 1 }}>
            {particles.map((p, i) => (
                <span
                    key={i}
                    className="rising-heart"
                    style={{
                        left: p.left,
                        bottom: "25%",
                        animationDelay: p.delay,
                        animationDuration: p.duration,
                        fontSize: p.size,
                        color: p.color,
                    }}
                >
                    ♥
                </span>
            ))}
        </div>
    );
}
