"use client";

import { motion } from "framer-motion";
import { ArrowRight, Tag, Car } from "lucide-react";
import { FEATURED_PARTS, TAG_STYLES } from "../lib/data";
import { containerVariants, cardVariants } from "../lib/variants";

const BRAND_DOT: Record<string, string> = {
    "Mercedes-Benz": "bg-zinc-300",
    Lexus: "bg-amber-400"
};

export default function FeaturedPartsSection() {
    return (
        <section id="parts" className="bg-zinc-900/50 py-28 px-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.5 }}
                    className="flex items-end justify-between mb-12"
                >
                    <div>
                        <p className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-3">
                            Featured Listings
                        </p>
                        <h2 className="font-display text-white text-5xl">
                            Parts In Stock Now
                        </h2>
                    </div>
                    <button className="hidden sm:flex items-center gap-2 text-sm text-amber-400 hover:text-amber-300 font-semibold transition-colors">
                        View All Parts <ArrowRight size={16} />
                    </button>
                </motion.div>

                {/* Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-60px" }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {FEATURED_PARTS.map(part => {
                        const tagStyle = TAG_STYLES[part.tag];
                        const brandDot = BRAND_DOT[part.brand] ?? "bg-zinc-400";

                        return (
                            <motion.div
                                key={part.partNumber}
                                variants={cardVariants}
                                className="group bg-zinc-950 border border-white/5 rounded-2xl overflow-hidden hover:border-amber-500/20 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                            >
                                {/* Thumbnail */}
                                <div className="relative h-48 overflow-hidden bg-zinc-900">
                                    <img
                                        src={part.img}
                                        alt={part.name}
                                        loading="lazy"
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 to-transparent" />

                                    {/* Tag */}
                                    <span
                                        className={`absolute top-3 left-3 inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full border ${tagStyle}`}
                                    >
                                        {part.tag === "Low Stock" && (
                                            <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
                                        )}
                                        {part.tag}
                                    </span>

                                    {/* Brand pill */}
                                    <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-zinc-950/80 border border-white/10 text-zinc-300">
                                        <span
                                            className={`w-1.5 h-1.5 rounded-full ${brandDot}`}
                                        />
                                        {part.brand}
                                    </span>
                                </div>

                                {/* Info */}
                                <div className="p-5">
                                    <div className="flex items-start justify-between gap-3 mb-2">
                                        <h3 className="text-white font-bold text-sm leading-tight">
                                            {part.name}
                                        </h3>
                                        <div className="text-amber-400 font-black text-sm shrink-0">
                                            {part.price}
                                        </div>
                                    </div>

                                    {/* Part number + category */}
                                    <div className="flex items-center gap-3 mb-3">
                                        <span className="flex items-center gap-1 text-zinc-600 text-xs font-mono">
                                            <Tag size={10} /> {part.partNumber}
                                        </span>
                                        <span className="text-zinc-700 text-xs">
                                            ·
                                        </span>
                                        <span className="text-zinc-500 text-xs">
                                            {part.category}
                                        </span>
                                    </div>

                                    {/* Compatibility */}
                                    <div className="flex items-start gap-1.5 mb-5">
                                        <Car
                                            size={11}
                                            className="text-zinc-600 mt-0.5 shrink-0"
                                        />
                                        <span className="text-zinc-600 text-xs leading-snug">
                                            {part.compatibility}
                                        </span>
                                    </div>

                                    <button className="w-full bg-white/5 hover:bg-amber-500 hover:text-black text-white border border-white/10 hover:border-amber-500 font-semibold text-sm py-2.5 rounded-xl transition-all duration-200">
                                        Order Part
                                    </button>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>

                {/* Mobile CTA */}
                <div className="mt-8 text-center sm:hidden">
                    <button className="inline-flex items-center gap-2 text-sm text-amber-400 font-semibold">
                        View All Parts <ArrowRight size={16} />
                    </button>
                </div>
            </div>
        </section>
    );
}
