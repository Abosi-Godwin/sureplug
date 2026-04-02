"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CATEGORIES } from "../lib/data";
import { containerVariants, cardVariants } from "../lib/variants";

export default function CategoriesSection() {
    return (
        <section id="categories" className="bg-zinc-900/50 py-28 px-6">
            <div className="max-w-7xl mx-auto">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-14"
                >
                    <p className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-3">
                        Browse by Category
                    </p>
                    <h2 className="font-display text-white text-5xl mb-3">
                        What We Stock
                    </h2>
                    <p className="text-zinc-400 max-w-md mx-auto text-sm">
                        Over 5,200 genuine parts across six categories — for
                        Mercedes-Benz and Lexus vehicles only.
                    </p>
                </motion.div>

                {/* Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-60px" }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
                >
                    {CATEGORIES.map(cat => (
                        <motion.div
                            key={cat.title}
                            variants={cardVariants}
                            className="group relative overflow-hidden bg-zinc-950 border border-white/5 rounded-2xl p-7 hover:border-white/10 transition-all duration-300 cursor-pointer"
                        >
                            {/* Glow blob — static class from data.ts */}
                            <div
                                className={`absolute -top-8 -right-8 w-28 h-28 rounded-full ${cat.glowClass} opacity-8 group-hover:opacity-15 transition-opacity blur-2xl pointer-events-none`}
                            />

                            {/* Icon + count */}
                            <div className="flex items-start justify-between mb-5">
                                <div
                                    className={`w-12 h-12 rounded-xl border flex items-center justify-center text-2xl ${cat.accentClass}`}
                                >
                                    {cat.icon}
                                </div>
                                <span className="text-zinc-600 text-xs font-semibold">
                                    {cat.count}
                                </span>
                            </div>

                            <h3 className="text-white font-bold text-lg mb-2">
                                {cat.title}
                            </h3>
                            <p className="text-zinc-500 text-sm leading-relaxed mb-5">
                                {cat.desc}
                            </p>

                            <div className="flex items-center gap-1.5 text-amber-400 text-xs font-semibold group-hover:gap-2.5 transition-all">
                                Browse category <ArrowRight size={13} />
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
