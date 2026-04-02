"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { HERO_SLIDES, STATS } from "../lib/data";

const BRANDS = ["Mercedes-Benz", "Lexus"] as const;

export default function HeroSection() {
    const [activeIdx, setActiveIdx] = useState<number>(0);

    useEffect(() => {
        const t = setInterval(
            () => setActiveIdx(i => (i + 1) % HERO_SLIDES.length),
            6000
        );
        return () => clearInterval(t);
    }, []);

    const slide = HERO_SLIDES[activeIdx];

    return (
        <section className="relative h-screen min-h-[640px] flex items-end overflow-hidden">
            {/* ── Background slides ── */}
            <div className="absolute inset-0">
                {HERO_SLIDES.map((s, i) => (
                    <div
                        key={s.img}
                        className={`absolute inset-0 transition-opacity duration-1000 ${
                            i === activeIdx ? "opacity-100" : "opacity-0"
                        }`}
                    >
                        <img
                            src={s.img}
                            alt=""
                            className="w-full h-full object-cover"
                            loading={i === 0 ? "eager" : "lazy"}
                        />
                    </div>
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/65 to-zinc-950/20" />
                <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/85 via-transparent to-transparent" />
            </div>

            {/* ── Content ── */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
                <div className="max-w-2xl">
                    {/* OEM badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 rounded-full px-4 py-1.5 mb-6"
                    >
                        <ShieldCheck size={13} className="text-amber-400" />
                        <span className="text-amber-400 text-xs font-semibold tracking-widest uppercase">
                            100% Genuine OEM Parts
                        </span>
                    </motion.div>

                    {/* Headline */}
                    <AnimatePresence mode="wait">
                        <motion.h1
                            key={activeIdx}
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -16 }}
                            transition={{ duration: 0.45, ease: "easeOut" }}
                            className="font-display line-clamp-2 text-white leading-[1.02] mb-5 whitespace-pre-line"
                            style={{ fontSize: "clamp(2.8rem, 6vw, 5rem)" }}
                        >
                            {slide.headline}
                        </motion.h1>
                    </AnimatePresence>

                    {/* Sub */}
                    <AnimatePresence mode="wait">
                        <motion.p
                            key={`sub-${activeIdx}`}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.4, delay: 0.1 }}
                            className="text-zinc-300 line-clamp-3 text-lg leading-relaxed mb-8 max-w-lg"
                        >
                            {slide.sub}
                        </motion.p>
                    </AnimatePresence>

                    {/* CTAs */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="flex flex-wrap gap-4"
                    >
                        <button className="bg-amber-500 hover:bg-amber-400 text-black font-bold px-7 py-3.5 rounded-xl flex items-center gap-2 transition-all hover:gap-3 text-sm">
                            Shop Parts <ArrowRight size={16} />
                        </button>
                        <button className="border border-white/20 hover:border-white/40 text-white px-7 py-3.5 rounded-xl flex items-center gap-2 transition-colors text-sm backdrop-blur-sm bg-white/5">
                            Book a Mechanic
                        </button>
                    </motion.div>

                    {/* Stats */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.35 }}
                        className="flex flex-wrap gap-6 mt-12 pt-8 border-t border-white/10"
                    >
                        {STATS.map(s => (
                            <div key={s.label}>
                                <div
                                    className="text-2xl font-display text-white"
                                    style={{ letterSpacing: "0.02em" }}
                                >
                                    {s.val}
                                </div>
                                <div className="text-xs text-zinc-500 mt-0.5 font-medium">
                                    {s.label}
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Slide indicators */}
                <div className="absolute bottom-20 right-6 flex flex-col gap-2">
                    {HERO_SLIDES.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setActiveIdx(i)}
                            aria-label={`Go to slide ${i + 1}`}
                            className={`w-1 rounded-full transition-all duration-300 ${
                                i === activeIdx
                                    ? "h-8 bg-amber-400"
                                    : "h-3 bg-white/20 hover:bg-white/40"
                            }`}
                        />
                    ))}
                </div>
            </div>

            {/* ── Brand bar ── */}
            <div className="absolute bottom-0 left-0 right-0 bg-zinc-950/80 backdrop-blur-sm border-t border-white/5 py-4 z-10">
                <div className="max-w-7xl mx-auto px-6 flex items-center gap-4">
                    <span className="text-zinc-600 text-xs font-semibold uppercase tracking-widest shrink-0">
                        Authorised for
                    </span>
                    {BRANDS.map(brand => (
                        <span
                            key={brand}
                            className="shrink-0 text-zinc-300 text-sm font-bold px-5 py-1.5 rounded-full border border-white/10 bg-white/5"
                        >
                            {brand}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}
