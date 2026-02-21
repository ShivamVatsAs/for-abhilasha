"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const LETTER_LINES = [
    "Dear Abhilasha,",
    "",
    "I've been meaning to write this for a while now,",
    "but words never felt enough for someone like you.",
    "",
    "You walked into my life like the first ray of sunshine",
    "after the longest winter — warm, golden, and impossible to ignore.",
    "",
    "I know I'm not perfect. I know I've made mistakes.",
    "There were days I didn't say what I should have,",
    "and days I said too much.",
    "",
    "But here's what I know for sure —",
    "you are the most real person I've ever known.",
    "No pretense. No filters. Just beautifully, stubbornly you.",
    "",
    "When you're happy, the whole room feels it.",
    "When you're angry, I know it's because you care deeply.",
    "And when you smile... honestly, it fixes everything.",
    "",
    "I don't need you to be anything other than what you are.",
    "The world has enough people trying to be someone else.",
    "You? You're a sunflower in a field of daisies.",
    "",
    "I'll always be here — trying, learning, growing.",
    "Not because I have to. Because you're worth it.",
    "",
    "With everything I have,",
    "— Someone who truly cares 💛",
];

export default function LetterPage() {
    const [visibleLines, setVisibleLines] = useState(0);
    const [showSeal, setShowSeal] = useState(false);

    useEffect(() => {
        let lineIndex = 0;
        const interval = setInterval(() => {
            lineIndex++;
            if (lineIndex >= LETTER_LINES.length) {
                clearInterval(interval);
                setTimeout(() => setShowSeal(true), 800);
            }
            setVisibleLines(lineIndex);
        }, 250);

        return () => clearInterval(interval);
    }, []);

    return (
        <main
            className="page-container bg-parchment"
            style={{
                gap: "1.5rem",
                position: "relative",
                overflow: "hidden",
                paddingTop: "3rem",
                paddingBottom: "6rem",
            }}
        >
            {/* Decorative ink drops */}
            <InkDrops />

            {/* Title */}
            <p
                className="fade-in"
                style={{
                    fontFamily: "var(--font-dancing), 'Dancing Script', cursive",
                    fontSize: "1.3rem",
                    color: "rgba(44, 24, 16, 0.5)",
                    zIndex: 2,
                }}
            >
                a letter, written from the heart...
            </p>

            {/* Paper */}
            <div className="letter-paper">
                <div className="letter-text">
                    {LETTER_LINES.map((line, i) => (
                        <div
                            key={i}
                            className="letter-line"
                            style={{
                                animationDelay: `${i * 0.25}s`,
                                opacity: i < visibleLines ? undefined : 0,
                                animation: i < visibleLines ? `inkAppear 0.8s ease-out ${i * 0.05}s forwards` : "none",
                                minHeight: line === "" ? "1.2rem" : undefined,
                            }}
                        >
                            {line}
                        </div>
                    ))}
                </div>

                {/* Wax seal */}
                {showSeal && (
                    <div className="wax-seal" style={{ animationDelay: "0s" }}>
                        💛
                    </div>
                )}
            </div>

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
                    href="/sunflower-garden"
                    className="nav-btn"
                    style={{
                        background: "linear-gradient(135deg, rgba(93, 64, 55, 0.8), rgba(93, 64, 55, 0.6))",
                        color: "#f5e6c8",
                        boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
                        fontSize: "1.1rem",
                        padding: "0.8rem 1.8rem",
                    }}
                >
                    ← Back
                </Link>
                <Link
                    href="/forever"
                    className="nav-btn"
                    style={{
                        background: "linear-gradient(135deg, #c0392b, #e74c3c, #FF6B9D)",
                        boxShadow: "0 8px 30px rgba(192, 57, 43, 0.35)",
                    }}
                >
                    One Last Surprise 🎆
                </Link>
            </div>
        </main>
    );
}

function InkDrops() {
    const drops = Array.from({ length: 8 }, (_, i) => ({
        left: `${15 + Math.random() * 70}%`,
        top: `${10 + Math.random() * 80}%`,
        size: `${3 + Math.random() * 5}px`,
        opacity: 0.08 + Math.random() * 0.12,
    }));

    return (
        <>
            {drops.map((d, i) => (
                <div
                    key={i}
                    className="ink-drop"
                    style={{
                        left: d.left,
                        top: d.top,
                        width: d.size,
                        height: d.size,
                        opacity: d.opacity,
                        zIndex: 0,
                    }}
                />
            ))}
        </>
    );
}
