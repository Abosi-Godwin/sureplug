"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, ArrowRight, type LucideIcon } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface FormState {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
}

interface ContactItem {
  icon: LucideIcon;
  label: string;
  value: string;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const CONTACT_ITEMS: ContactItem[] = [
  { icon: Phone,  label: "Call Us", value: "+234 803 000 0000"             },
  { icon: Mail,   label: "Email",   value: "hello@sureplugauto.com"        },
  { icon: MapPin, label: "Office",  value: "Victoria Island, Lagos, Nigeria" },
];

const INPUT_CLASS =
  "w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/50 transition-colors";

const LABEL_CLASS =
  "block text-zinc-500 text-xs font-semibold uppercase tracking-wide mb-2";

const INITIAL_FORM: FormState = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  message: "",
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: wire to Resend / your API route
    console.log("Contact form submitted:", form);
    setForm(INITIAL_FORM);
  };

  return (
    <section id="contact" className="bg-zinc-950 py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* ── Left — copy + info ── */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <p className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-4">
              Get In Touch
            </p>
            <h2
              className="font-display text-white leading-tight mb-5"
              style={{ fontSize: "clamp(2.5rem, 4vw, 3.5rem)" }}
            >
              Ready To Find Your Next Car?
            </h2>
            <p className="text-zinc-400 text-base leading-relaxed mb-10">
              Our team is on hand to assist with any questions, whether you&apos;re
              buying, selling, or just browsing. Drop us a line.
            </p>

            <div className="flex flex-col gap-5">
              {CONTACT_ITEMS.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                    <Icon size={16} />
                  </div>
                  <div>
                    <div className="text-zinc-600 text-xs font-semibold uppercase tracking-wide">
                      {label}
                    </div>
                    <div className="text-white text-sm font-medium">{value}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── Right — form ── */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, ease: "easeOut", delay: 0.05 }}
            className="bg-zinc-900 border border-white/5 rounded-2xl p-8"
          >
            <h3 className="text-white font-bold text-lg mb-6">Send a Message</h3>

            <form onSubmit={handleSubmit} noValidate>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label htmlFor="firstName" className={LABEL_CLASS}>
                    First Name
                  </label>
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    placeholder="Emeka"
                    value={form.firstName}
                    onChange={handleChange}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className={LABEL_CLASS}>
                    Last Name
                  </label>
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    placeholder="Johnson"
                    value={form.lastName}
                    onChange={handleChange}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="mb-4">
                <label htmlFor="email" className={LABEL_CLASS}>Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  className={INPUT_CLASS}
                />
              </div>

              <div className="mb-4">
                <label htmlFor="phone" className={LABEL_CLASS}>Phone</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+234 000 000 0000"
                  value={form.phone}
                  onChange={handleChange}
                  className={INPUT_CLASS}
                />
              </div>

              <div className="mb-6">
                <label htmlFor="message" className={LABEL_CLASS}>Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Tell us what you're looking for..."
                  value={form.message}
                  onChange={handleChange}
                  className={`${INPUT_CLASS} resize-none`}
                />
              </div>

              <button
                type="submit"
                className="w-full bg-amber-500 hover:bg-amber-400 text-black font-bold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 text-sm"
              >
                Send Message <ArrowRight size={16} />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
