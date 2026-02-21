"use client";

import Link from "next/link";
import { useState, useCallback } from "react";

const STAR_MESSAGES = [
    { emoji: "🌻", message: "You light up every room you walk into — like a sunflower turning toward the sun." },
    { emoji: "✨", message: "Your laugh is my favorite sound in the entire universe." },
    { emoji: "💫", message: "You don't need anyone to tell you you're amazing — but I'll keep reminding you anyway." },
    { emoji: "🌸", message: "The way you care about people shows how beautiful your soul truly is." },
    { emoji: "⭐", message: "You're the kind of person who makes the world feel less heavy." },
    { emoji: "🦋", message: "Your strength inspires me more than you'll ever know." },
    { emoji: "🌙", message: "Even on your worst days, you shine brighter than most people on their best." },
    { emoji: "💛", message: "If I could give you one thing, it would be the ability to see yourself through my eyes." },
];

function generateStarField() {
    const bgStars = Array.from({ length: 80 }, (_, i) => ({
        id: `bg-${i}`,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: 1 + Math.random() * 2,
        delay: Math.random() * 6,
        duration: 2 + Math.random() * 4,
    }));

    const specialStars = STAR_MESSAGES.map((_, i) => ({
        id: `special-${i}`,
        x: 10 + (i % 4) * 22 + (Math.random() - 0.5) * 12,
        y: 15 + Math.floor(i / 4) * 40 + (Math.random() - 0.5) * 15,
        size: 6 + Math.random() * 4,
        delay: Math.random() * 3,
        duration: 1.5 + Math.random() * 2,
        messageIndex: i,
    }));

    return { bgStars, specialStars };
}

export default function StarsForYouPage() {
    const [{ bgStars, specialStars }] = useState(() => generateStarField());
    const [revealedStars, setRevealedStars] = useState<Set<number>>(new Set());
    const [activeMessage, setActiveMessage] = useState<number | null>(null);

    const handleStarClick = useCallback((index: number) => {
        setRevealedStars((prev) => new Set(prev).add(index));
        setActiveMessage(index);
    }, []);

    const closeMessage = useCallback(() => {
        setActiveMessage(null);
    }, []);

    const allFound = revealedStars.size === STAR_MESSAGES.length;

    return (
        <main
            className="page-container bg-night-sky"
            style={{ gap: "1rem", position: "relative", overflow: "hidden", cursor: "default" }}
        >
            {/* Background stars */}
            <div className="stars-container">
                {bgStars.map((s) => (
                    <span
                        key={s.id}
                        className="star"
                        style={{
                            left: `${s.x}%`,
                            top: `${s.y}%`,
                            width: `${s.size}px`,
                            height: `${s.size}px`,
                            animationDelay: `${s.delay}s`,
                            animationDuration: `${s.duration}s`,
                        }}
                    />
                ))}
            </div>

            {/* Shooting stars */}
            <ShootingStars />

            {/* Title */}
            <h1
                className="heading-cursive fade-in"
                style={{ fontSize: "3rem", zIndex: 5, marginBottom: "0.5rem" }}
            >
                Stars For You
            </h1>
            <p
                className="fade-in fade-in-delay-1"
                style={{
                    fontFamily: "var(--font-dancing), 'Dancing Script', cursive",
                    fontSize: "1.2rem",
                    color: "rgba(255,255,255,0.5)",
                    zIndex: 5,
                }}
            >
                Tap the golden stars to discover messages ✨
            </p>

            {/* Star counter */}
            <div className="star-counter fade-in fade-in-delay-2" style={{ zIndex: 5 }}>
                {revealedStars.size} of {STAR_MESSAGES.length} stars discovered
            </div>

            {/* Interactive special stars */}
            {specialStars.map((s) => (
                <button
                    key={s.id}
                    onClick={() => handleStarClick(s.messageIndex)}
                    className={`interactive-star ${revealedStars.has(s.messageIndex) ? "revealed" : ""}`}
                    style={{
                        position: "absolute",
                        left: `${s.x}%`,
                        top: `${s.y}%`,
                        width: `${s.size * 2}px`,
                        height: `${s.size * 2}px`,
                        background: revealedStars.has(s.messageIndex)
                            ? "radial-gradient(circle, #FFD700, #FFA500)"
                            : "radial-gradient(circle, #FFD700 0%, #FFC107 40%, transparent 70%)",
                        border: "none",
                        borderRadius: "50%",
                        cursor: "pointer",
                        boxShadow: revealedStars.has(s.messageIndex)
                            ? "0 0 20px rgba(255, 215, 0, 0.8), 0 0 40px rgba(255, 215, 0, 0.4)"
                            : "0 0 10px rgba(255, 215, 0, 0.5)",
                        animationDelay: `${s.delay}s`,
                        animationDuration: `${s.duration}s`,
                    }}
                    aria-label={`Star ${s.messageIndex + 1}`}
                />
            ))}

            {/* Message Popup */}
            {activeMessage !== null && (
                <div className="star-message-popup">
                    <button className="close-btn" onClick={closeMessage}>×</button>
                    <div style={{ fontSize: "2.5rem", marginBottom: "1rem", textAlign: "center" }}>
                        {STAR_MESSAGES[activeMessage].emoji}
                    </div>
                    <p
                        style={{
                            fontFamily: "var(--font-playfair), 'Playfair Display', serif",
                            fontSize: "1.15rem",
                            lineHeight: 1.8,
                            color: "var(--cream)",
                            textAlign: "center",
                            fontStyle: "italic",
                        }}
                    >
                        {STAR_MESSAGES[activeMessage].message}
                    </p>
                    <p
                        style={{
                            fontFamily: "var(--font-dancing), 'Dancing Script', cursive",
                            fontSize: "1rem",
                            color: "rgba(255, 215, 0, 0.6)",
                            textAlign: "center",
                            marginTop: "1rem",
                        }}
                    >
                        — for Abhilasha
                    </p>
                </div>
            )}

            {/* Overlay to close popup */}
            {activeMessage !== null && (
                <div
                    onClick={closeMessage}
                    style={{
                        position: "fixed",
                        inset: 0,
                        background: "rgba(0,0,0,0.4)",
                        zIndex: 50,
                    }}
                />
            )}

            {/* Nav */}
            <div
                className="fade-in fade-in-delay-3"
                style={{
                    position: "fixed",
                    bottom: "2rem",
                    display: "flex",
                    gap: "1rem",
                    zIndex: 5,
                }}
            >
                <Link href="/heart-tree" className="nav-btn nav-btn-dark">
                    ← Back
                </Link>
                <Link href="/sunflower-garden" className="nav-btn" style={{ animation: "fadeIn 0.8s ease-out forwards" }}>
                    Enter the Garden 🌻
                </Link>
            </div>

            {/* Hint when all found */}
            {allFound && (
                <p
                    style={{
                        position: "fixed",
                        bottom: "5.5rem",
                        fontFamily: "var(--font-dancing), 'Dancing Script', cursive",
                        fontSize: "1.3rem",
                        color: "#FFD700",
                        zIndex: 5,
                        animation: "fadeIn 0.8s ease-out forwards",
                        textShadow: "0 0 20px rgba(255, 215, 0, 0.5)",
                    }}
                >
                    You found all the stars! ✨ A garden awaits...
                </p>
            )}
        </main>
    );
}

function ShootingStars() {
    const shootingStars = Array.from({ length: 3 }, (_, i) => ({
        top: `${10 + Math.random() * 40}%`,
        left: `${60 + Math.random() * 40}%`,
        delay: `${i * 8 + Math.random() * 5}s`,
        duration: `${6 + Math.random() * 4}s`,
    }));

    return (
        <>
            {shootingStars.map((s, i) => (
                <div
                    key={i}
                    className="shooting-star"
                    style={{
                        top: s.top,
                        left: s.left,
                        animationDelay: s.delay,
                        animationDuration: s.duration,
                    }}
                />
            ))}
        </>
    );
}
