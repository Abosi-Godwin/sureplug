"use client";

import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { MECHANIC_PERKS } from "@/lib/data";

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.45, ease: "easeOut" }
    }
};

export default function MechanicsSection() {
    return (
        <section id="mechanics" className="bg-zinc-950 py-28 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* ── Left — image + badge ── */}
                    <motion.div
                        initial={{ opacity: 0, x: -24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="relative"
                    >
                        <div className="relative rounded-2xl overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?w=900&q=80"
                                alt="SurePlug certified mechanic at work"
                                loading="lazy"
                                className="w-full h-[420px] object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/50 to-transparent" />
                        </div>

                        {/* Floating badge */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: 0.3 }}
                            className="absolute -bottom-5 -right-4 bg-zinc-900 border border-white/10 rounded-2xl p-4 shadow-xl"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/25 flex items-center justify-center text-xl shrink-0">
                                    🔧
                                </div>
                                <div>
                                    <div className="text-white font-bold text-sm">
                                        Standby Mechanics
                                    </div>
                                    <div className="flex items-center gap-1.5 mt-0.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                        <span className="text-emerald-400 text-xs font-medium">
                                            Available now
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* ── Right — copy + perks ── */}
                    <motion.div
                        initial={{ opacity: 0, x: 24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{
                            duration: 0.6,
                            ease: "easeOut",
                            delay: 0.05
                        }}
                    >
                        <p className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-4">
                            In-House Service
                        </p>
                        <h2
                            className="font-display text-white leading-tight mb-5"
                            style={{ fontSize: "clamp(2.2rem, 4vw, 3.2rem)" }}
                        >
                            Parts Fitted By Professionals
                        </h2>
                        <p className="text-zinc-400 text-base leading-relaxed mb-10">
                            Buying the part is only half the job. Our standby
                            certified mechanics are on-site every business day —
                            no appointment needed for standard installations.
                            Drop in, get it done.
                        </p>

                        {/* Perks grid */}
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10"
                        >
                            {MECHANIC_PERKS.map(perk => (
                                <motion.div
                                    key={perk.title}
                                    variants={itemVariants}
                                    className="bg-zinc-900 border border-white/5 rounded-xl p-5 hover:border-amber-500/20 transition-colors"
                                >
                                    <div className="text-2xl mb-3">
                                        {perk.icon}
                                    </div>
                                    <h4 className="text-white font-semibold text-sm mb-1.5">
                                        {perk.title}
                                    </h4>
                                    <p className="text-zinc-500 text-xs leading-relaxed">
                                        {perk.desc}
                                    </p>
                                </motion.div>
                            ))}
                        </motion.div>

                        {/* CTAs */}
                        <div className="flex flex-wrap gap-4">
                            <button className="bg-amber-500 hover:bg-amber-400 text-black font-bold px-6 py-3 rounded-xl flex items-center gap-2 transition-all hover:gap-3 text-sm">
                                Book a Mechanic <ArrowRight size={16} />
                            </button>
                            <button className="border border-white/15 hover:border-white/30 text-white px-6 py-3 rounded-xl flex items-center gap-2 transition-colors text-sm">
                                <Phone size={15} /> Call Now
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
