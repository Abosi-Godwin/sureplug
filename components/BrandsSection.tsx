"use client";

import { motion } from "framer-motion";
import { ShieldCheck, ArrowRight } from "lucide-react";

const BRANDS = [
    {
        name: "Mercedes-Benz",
        tagline: "The best or nothing.",
        desc: "From the A-Class to the S-Class and the full AMG range — we stock genuine OEM parts for every Mercedes-Benz model in the Nigerian market.",
        partCount: "2,800+",
        models: [
            "A-Class",
            "C-Class",
            "E-Class",
            "S-Class",
            "GLC",
            "GLE",
            "GLS",
            "AMG"
        ],
        accentColor: "border-zinc-600 hover:border-zinc-400",
        badgeColor: "bg-zinc-800 text-zinc-200",
        img: "https://images.unsplash.com/photo-1617531653332-bd46c16f4d68?w=800&q=80"
    },
    {
        name: "Lexus",
        tagline: "Experience amazing.",
        desc: "Precision-engineered genuine parts for the full Lexus lineup — from the IS series to the flagship LX, stocked and ready for same-day dispatch.",
        partCount: "2,400+",
        models: [
            "IS 250/300",
            "ES 350",
            "RX 350",
            "NX 300",
            "GX 460",
            "LX 570",
            "UX",
            "LS"
        ],
        accentColor: "border-amber-500/40 hover:border-amber-500/70",
        badgeColor: "bg-amber-500/10 text-amber-400",
        img: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80"
    }
] as const;

export default function BrandsSection() {
    return (
        <section id="brands" className="bg-zinc-950 py-28 px-6">
            <div className="max-w-7xl mx-auto">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-14"
                >
                    <p className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-3">
                        Our Brands
                    </p>
                    <h2 className="font-display text-white text-5xl mb-3">
                        Two Brands. One Standard.
                    </h2>
                    <p className="text-zinc-400 max-w-md mx-auto text-sm">
                        We specialise exclusively in Mercedes-Benz and Lexus —
                        because depth beats breadth when your car depends on it.
                    </p>
                </motion.div>

                {/* Brand cards */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {BRANDS.map((brand, i) => (
                        <motion.div
                            key={brand.name}
                            initial={{ opacity: 0, x: i === 0 ? -24 : 24 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-60px" }}
                            transition={{
                                duration: 0.55,
                                ease: "easeOut",
                                delay: i * 0.08
                            }}
                            className={`group relative overflow-hidden bg-zinc-900 border rounded-2xl transition-all duration-300 cursor-pointer ${brand.accentColor}`}
                        >
                            {/* Image */}
                            <div className="relative h-52 overflow-hidden">
                                <img
                                    src={brand.img}
                                    alt={brand.name}
                                    loading="lazy"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/40 to-transparent" />
                                <div
                                    className={`absolute top-4 left-4 text-xs font-bold px-3 py-1.5 rounded-full ${brand.badgeColor}`}
                                >
                                    {brand.partCount} parts
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-7">
                                <div className="flex items-start justify-between mb-3">
                                    <div>
                                        <h3 className="text-white font-black text-2xl">
                                            {brand.name}
                                        </h3>
                                        <p className="text-zinc-500 text-sm italic mt-0.5">
                                            &ldquo;{brand.tagline}&rdquo;
                                        </p>
                                    </div>
                                    <ShieldCheck
                                        size={20}
                                        className="text-amber-400 shrink-0 mt-1"
                                    />
                                </div>

                                <p className="text-zinc-400 text-sm leading-relaxed mb-5">
                                    {brand.desc}
                                </p>

                                {/* Model pills */}
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {brand.models.map(model => (
                                        <span
                                            key={model}
                                            className="text-xs text-zinc-500 border border-white/8 rounded-full px-3 py-1"
                                        >
                                            {model}
                                        </span>
                                    ))}
                                </div>

                                <button className="flex items-center gap-2 text-sm text-amber-400 hover:text-amber-300 font-semibold transition-all group-hover:gap-3">
                                    Shop {brand.name} parts{" "}
                                    <ArrowRight size={15} />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
