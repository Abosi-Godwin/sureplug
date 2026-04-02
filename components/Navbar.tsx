"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Car, Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/data";

interface NavbarProps {
  scrolled: boolean;
}

export default function Navbar({ scrolled }: NavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-zinc-950/95 backdrop-blur-md border-b border-white/5 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

        {/* ── Logo ── */}
        <a href="#" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center">
            <Car size={16} className="text-black" strokeWidth={2.5} />
          </div>
          <span className="font-black text-white text-lg tracking-tight">
            Sure<span className="text-amber-400">Plug</span>
          </span>
        </a>

        {/* ── Desktop links ── */}
        <ul className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-sm text-zinc-400 hover:text-white transition-colors font-medium"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* ── Desktop CTA ── */}
        <div className="hidden lg:flex items-center gap-3">
          <button className="text-sm text-zinc-300 hover:text-white transition-colors font-medium px-4 py-2">
            Sign In
          </button>
          <button className="bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm px-5 py-2.5 rounded-lg transition-colors">
            Start Bidding
          </button>
        </div>

        {/* ── Mobile toggle ── */}
        <button
          className="lg:hidden text-white"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* ── Mobile drawer ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-zinc-950 border-t border-white/10 px-6 py-5 flex flex-col gap-4"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-zinc-300 hover:text-white text-sm font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="flex gap-3 pt-2 border-t border-white/10">
              <button className="flex-1 border border-white/20 text-white text-sm py-2.5 rounded-lg">
                Sign In
              </button>
              <button className="flex-1 bg-amber-500 text-black font-bold text-sm py-2.5 rounded-lg">
                Start Bidding
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
