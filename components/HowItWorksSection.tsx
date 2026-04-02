"use client";

import { motion } from "framer-motion";
import {
    Search,
    ShoppingCart,
    CheckCircle,
    Wrench,
    type LucideIcon
} from "lucide-react";

import { STEPS, type Step } from "../lib/data";
import {
    containerVariants,
    heroCardVariants as cardVariants
} from "../lib/variants";

const ICON_MAP: Record<Step["icon"], LucideIcon> = {
    Search,
    ShoppingCart,
    CheckCircle,
    Wrench
};

export default function HowItWorksSection() {
    return (
        <section id="how" className="bg-zinc-950 py-28 px-6">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <p className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-3">
                        The Process
                    </p>
                    <h2 className="font-display text-white text-5xl mb-4">
                        How SurePlug Works
                    </h2>
                    <p className="text-zinc-400 max-w-lg mx-auto text-base">
                        From finding the right part to driving away — every step
                        is handled with precision.
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-60px" }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative"
                >
                    {/* Connector line */}
                    <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />

                    {STEPS.map(step => {
                        const Icon = ICON_MAP[step.icon];
                        return (
                            <motion.div
                                key={step.num}
                                variants={cardVariants}
                                className="group relative bg-zinc-900 border border-white/5 rounded-2xl p-7 hover:border-amber-500/30 transition-all duration-300 hover:-translate-y-1"
                            >
                                <div className="flex items-start justify-between mb-5">
                                    <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 group-hover:bg-amber-500 group-hover:text-black group-hover:border-amber-500 transition-all duration-300">
                                        <Icon size={22} />
                                    </div>
                                    <span
                                        className="font-display text-zinc-800 group-hover:text-zinc-700 transition-colors"
                                        style={{
                                            fontSize: "2.5rem",
                                            lineHeight: 1
                                        }}
                                    >
                                        {step.num}
                                    </span>
                                </div>
                                <h3 className="text-white font-bold text-base mb-2">
                                    {step.title}
                                </h3>
                                <p className="text-zinc-500 text-sm leading-relaxed">
                                    {step.desc}
                                </p>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
