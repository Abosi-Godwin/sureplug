"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { TESTIMONIALS } from "../lib/data";
import {
    containerVariants,
    cardVariants as itemVariants
} from "../lib/variants";
 
export default function TestimonialsSection() {
    return (
        <section className="bg-zinc-950 py-28 px-6">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-14"
                >
                    <p className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-3">
                        Reviews
                    </p>
                    <h2 className="font-display text-white text-5xl">
                        What Buyers Say
                    </h2>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-60px" }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-6"
                >
                    {TESTIMONIALS.map(t => (
                        <motion.div
                            key={t.name}
                            variants={itemVariants}
                            className="bg-zinc-900 border border-white/5 rounded-2xl p-7 flex flex-col gap-5 hover:border-white/10 transition-colors"
                        >
                            <div className="flex gap-1">
                                {Array.from({ length: t.rating }).map(
                                    (_, j) => (
                                        <Star
                                            key={j}
                                            size={14}
                                            className="text-amber-400 fill-amber-400"
                                        />
                                    )
                                )}
                            </div>

                            <p className="text-zinc-300 text-sm leading-relaxed flex-1">
                                &ldquo;{t.text}&rdquo;
                            </p>

                            <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                                <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 font-bold text-xs shrink-0">
                                    {t.avatar}
                                </div>
                                <div>
                                    <div className="text-white font-semibold text-sm">
                                        {t.name}
                                    </div>
                                    <div className="text-zinc-600 text-xs">
                                        {t.role}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
