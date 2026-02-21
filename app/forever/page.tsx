"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const FIREWORK_COLORS = [
    "#FF6B9D", "#FFD700", "#FF4081", "#FFA500", "#E91E63",
    "#FFD54F", "#FF8A80", "#FF80AB", "#BA68C8", "#64FFDA",
    "#FFE082", "#FF7043", "#F06292", "#CE93D8", "#81D4FA",
];

function generateFireworks() {
    return Array.from({ length: 12 }, (_, i) => {
        const cx = 10 + Math.random() * 80;
        const cy = 10 + Math.random() * 50;
        const color = FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
        const particles = Array.from({ length: 16 }, (_, j) => {
            const angle = (j / 16) * Math.PI * 2;
            const distance = 40 + Math.random() * 60;
            return {
                x: Math.cos(angle) * distance,
                y: Math.sin(angle) * distance,
                color: FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)],
                size: 3 + Math.random() * 4,
            };
        });

        return {
            cx,
            cy,
            color,
            particles,
            delay: i * 0.8 + Math.random() * 2,
            duration: 2 + Math.random() * 1.5,
        };
    });
}

export default function ForeverPage() {
    const [fireworks] = useState(() => generateFireworks());
    const [showMessage, setShowMessage] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setShowMessage(true), 2000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <main
            className="page-container bg-finale-night"
            style={{
                gap: "2rem",
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* Stars */}
            <StarsBackground />

            {/* Fireworks */}
            {fireworks.map((fw, i) => (
                <div
                    key={i}
                    style={{
                        position: "absolute",
                        left: `${fw.cx}%`,
                        top: `${fw.cy}%`,
                        zIndex: 2,
                    }}
                >
                    {/* Trail */}
                    <div
                        className="firework-trail"
                        style={{
                            background: fw.color,
                            animationDelay: `${fw.delay}s`,
                            animationDuration: `${fw.duration * 0.5}s`,
                            left: "0",
                            bottom: "0",
                        }}
                    />
                    {/* Burst particles */}
                    {fw.particles.map((p, j) => (
                        <div
                            key={j}
                            style={{
                                position: "absolute",
                                width: `${p.size}px`,
                                height: `${p.size}px`,
                                borderRadius: "50%",
                                background: p.color,
                                boxShadow: `0 0 6px ${p.color}, 0 0 12px ${p.color}`,
                                opacity: 0,
                                animation: `fireworkParticle ${fw.duration}s ease-out infinite`,
                                animationDelay: `${fw.delay + fw.duration * 0.4}s`,
                                // @ts-expect-error CSS custom properties
                                "--tx": `${p.x}px`,
                                "--ty": `${p.y}px`,
                            }}
                        />
                    ))}
                </div>
            ))}

            {/* Main message */}
            {showMessage && (
                <div
                    style={{
                        zIndex: 10,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: "1.5rem",
                        animation: "fadeIn 1.5s ease-out forwards",
                    }}
                >
                    <div className="finale-message">
                        You&apos;re My Sunflower
                    </div>

                    <div
                        style={{
                            fontFamily: "var(--font-dancing), 'Dancing Script', cursive",
                            fontSize: "2rem",
                            color: "rgba(255, 215, 0, 0.8)",
                            animation: "fadeIn 1.5s ease-out 0.5s forwards",
                            opacity: 0,
                        }}
                    >
                        Forever & Always 🌻
                    </div>

                    <hr className="golden-divider" style={{ margin: "0.5rem auto" }} />

                    <div
                        className="glow-card"
                        style={{
                            maxWidth: "500px",
                            animation: "fadeIn 1.5s ease-out 1s forwards",
                            opacity: 0,
                        }}
                    >
                        <p className="text-warm" style={{ textAlign: "center" }}>
                            Abhilasha, this entire journey — every star, every sunflower,
                            every word — was made just for you. Because you deserve to
                            know how truly special you are.
                        </p>
                        <p
                            style={{
                                fontFamily: "var(--font-dancing), 'Dancing Script', cursive",
                                fontSize: "1.3rem",
                                color: "var(--gold)",
                                textAlign: "center",
                                marginTop: "1rem",
                            }}
                        >
                            Never stop being you. The world needs your light. 💛
                        </p>
                    </div>

                    <div style={{ fontSize: "3rem", marginTop: "0.5rem" }}>
                        <span className="heartbeat">💛</span>
                    </div>
                </div>
            )}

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
                <Link href="/letter" className="nav-btn nav-btn-dark">
                    ← Back
                </Link>
                <Link href="/" className="nav-btn">
                    Start Over 🌻
                </Link>
            </div>

            {/* Firework particle animation */}
            <style>{`
        @keyframes fireworkParticle {
          0% {
            transform: translate(0, 0) scale(0);
            opacity: 0;
          }
          20% {
            opacity: 1;
            transform: translate(0, 0) scale(1);
          }
          100% {
            transform: translate(var(--tx), var(--ty)) scale(0);
            opacity: 0;
          }
        }
      `}</style>
        </main>
    );
}

function StarsBackground() {
    const stars = Array.from({ length: 50 }, (_, i) => ({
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
