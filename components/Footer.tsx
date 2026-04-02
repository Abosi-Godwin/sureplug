// No "use client" needed — no state or effects in this component
import {
    FaInstagram,
    FaXTwitter,
    FaFacebook,
    FaYoutube
} from "react-icons/fa6";
import type { IconType } from "react-icons";
import { Car } from "lucide-react";
import { FOOTER_LINKS } from "@/lib/data";

interface SocialLink {
    Icon: IconType;
    label: string;
}

const SOCIALS: SocialLink[] = [
    { Icon: FaInstagram, label: "Instagram" },
    { Icon: FaXTwitter, label: "X (Twitter)" },
    { Icon: FaFacebook, label: "Facebook" },
    { Icon: FaYoutube, label: "YouTube" }
];

export default function Footer() {
    return (
        <footer className="bg-zinc-950 border-t border-white/5 pt-16 pb-8 px-6">
            <div className="max-w-7xl mx-auto">
                {/* ── Top grid ── */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-14">
                    {/* Brand */}
                    <div className="col-span-2 md:col-span-1">
                        <div className="flex items-center gap-2.5 mb-4">
                            <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center">
                                <Car
                                    size={16}
                                    className="text-black"
                                    strokeWidth={2.5}
                                />
                            </div>
                            <span className="font-black text-white text-lg tracking-tight">
                                Sure<span className="text-amber-400">Plug</span>
                            </span>
                        </div>
                        <p className="text-zinc-500 text-sm leading-relaxed mb-5">
                            Nigeria&apos;s most trusted platform for premium car
                            auctions and verified vehicle listings.
                        </p>
                        <div className="flex gap-3">
                            {SOCIALS.map(({ Icon, label }) => (
                                <button
                                    key={label}
                                    aria-label={label}
                                    className="w-9 h-9 rounded-xl bg-zinc-900 border border-white/5 hover:border-amber-500/30 hover:text-amber-400 text-zinc-500 flex items-center justify-center transition-all duration-200"
                                >
                                    <Icon size={15} />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Link columns */}
                    {Object.entries(FOOTER_LINKS).map(([category, links]) => (
                        <div key={category}>
                            <h4 className="text-white font-bold text-sm mb-5">
                                {category}
                            </h4>
                            <ul className="flex flex-col gap-3">
                                {links.map(link => (
                                    <li key={link}>
                                        <a
                                            href="#"
                                            className="text-zinc-500 hover:text-white transition-colors text-sm"
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* ── Newsletter ── */}
                <div className="bg-zinc-900 border border-white/5 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
                    <div>
                        <p className="text-white font-bold text-base mb-1">
                            Stay in the loop
                        </p>
                        <p className="text-zinc-500 text-sm">
                            Get notified about new auctions and exclusive deals.
                        </p>
                    </div>
                    <div className="flex flex-col gap-3 w-full md:flex-row sm:w-auto">
                        <input
                            type="email"
                            placeholder="your@email.com"
                            className="flex-1 sm:w-60 bg-zinc-950 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/50 transition-colors"
                        />
                        <button className="bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm px-5 py-2.5 rounded-xl transition-colors whitespace-nowrap">
                            Subscribe
                        </button>
                    </div>
                </div>

                {/* ── Bottom bar ── */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-white/5">
                    <p className="text-zinc-600 text-xs">
                        &copy; {new Date().getFullYear()} SurePlug Auto Ltd. All
                        rights reserved.
                    </p>
                    <p className="text-zinc-700 text-xs">
                        Built with ❤️ for the Nigerian market
                    </p>
                </div>
            </div>
        </footer>
    );
}
