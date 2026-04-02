// lib/variants.ts
// Typed Framer Motion variants — import from here instead of defining
// per-component. Framer Motion v12 requires the `Variants` type to narrow
// `ease` from `string` to the `Easing` union it expects.

import { type Variants } from "framer-motion";

/** Stagger wrapper — apply to the grid/list parent */
export const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

/** Slower stagger for larger grids */
export const containerVariantsFast: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

/** Standard fade-up card */
export const cardVariants: Variants = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

/** Slightly slower for hero-scale elements */
export const heroCardVariants: Variants = {
  hidden:  { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

/** Fade only — no Y movement */
export const fadeVariants: Variants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.4 } },
};

/** Section heading — single element, no stagger needed */
export const headingVariants: Variants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};
