// lib/data.ts

// ─── Types ────────────────────────────────────────────────────────────────────

export type NavLink = {
    label: string;
    href: string;
};

export type StepIconKey = "Search" | "ShoppingCart" | "CheckCircle" | "Wrench";

export type Step = {
    num: string;
    icon: StepIconKey;
    title: string;
    desc: string;
};

export type PartTag = "In Stock" | "Low Stock" | "New Arrival" | "Bestseller";

export type PartBrand = "Mercedes-Benz" | "Lexus";

export type FeaturedPart = {
    name: string;
    partNumber: string;
    brand: PartBrand;
    category: string;
    price: string;
    img: string;
    tag: PartTag;
    compatibility: string;
};

export type Category = {
    title: string;
    desc: string;
    count: string;
    icon: string;
    /** Full static Tailwind class strings — never interpolate dynamically */
    accentClass: string;
    glowClass: string;
};

export type Testimonial = {
    name: string;
    role: string;
    rating: number;
    avatar: string;
    text: string;
};

export type FAQ = {
    q: string;
    a: string;
};

export type Stat = {
    val: string;
    label: string;
};

export type HeroSlide = {
    headline: string;
    sub: string;
    img: string;
};

export type MechanicPerk = {
    icon: string;
    title: string;
    desc: string;
};

// ─── Data ─────────────────────────────────────────────────────────────────────

export const NAV_LINKS: NavLink[] = [
    { label: "Shop Parts", href: "#parts" },
    { label: "Categories", href: "#categories" },
    { label: "Brands", href: "#brands" },
    { label: "Mechanics", href: "#mechanics" },
    { label: "Contact", href: "#contact" }
];

export const STEPS: Step[] = [
    {
        num: "01",
        icon: "Search",
        title: "Find Your Part",
        desc: "Search by part name, number, or your vehicle model. Every listing includes full compatibility details."
    },
    {
        num: "02",
        icon: "ShoppingCart",
        title: "Place Your Order",
        desc: "Order online or call us directly. We confirm availability and dispatch same-day for in-stock items."
    },
    {
        num: "03",
        icon: "CheckCircle",
        title: "Verify Compatibility",
        desc: "Our team cross-checks your part against your vehicle's chassis number before it leaves our store."
    },
    {
        num: "04",
        icon: "Wrench",
        title: "Install or Deliver",
        desc: "Pick up and fit it yourself, or book one of our standby mechanics for fast professional installation."
    }
];

export const FEATURED_PARTS: FeaturedPart[] = [
    {
        name: "Brake Pad Set — Front",
        partNumber: "MB-0044202420",
        brand: "Mercedes-Benz",
        category: "Brake Systems",
        price: "₦42,500",
        img: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600&q=80",
        tag: "Bestseller",
        compatibility: "C-Class, E-Class, GLC (2016–2023)"
    },
    {
        name: "Engine Air Filter",
        partNumber: "LX-1780131110",
        brand: "Lexus",
        category: "Engine Parts",
        price: "₦18,000",
        img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
        tag: "In Stock",
        compatibility: "RX 350, ES 350, NX 300 (2018–2024)"
    },
    {
        name: "Oil Filter — OEM",
        partNumber: "MB-6511800009",
        brand: "Mercedes-Benz",
        category: "Engine Parts",
        price: "₦9,800",
        img: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&q=80",
        tag: "In Stock",
        compatibility: "A-Class, B-Class, CLA, GLA (2013–2024)"
    },
    {
        name: "Front Shock Absorber",
        partNumber: "LX-4851048250",
        brand: "Lexus",
        category: "Suspension",
        price: "₦185,000",
        img: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=600&q=80",
        tag: "Low Stock",
        compatibility: "GX 460, LX 570 (2014–2022)"
    },
    {
        name: "Serpentine Belt Kit",
        partNumber: "MB-0009938896",
        brand: "Mercedes-Benz",
        category: "Engine Parts",
        price: "₦34,000",
        img: "https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=600&q=80",
        tag: "New Arrival",
        compatibility: "E-Class, S-Class, GLE (2017–2024)"
    },
    {
        name: "Cabin Air Filter",
        partNumber: "LX-8713948010",
        brand: "Lexus",
        category: "Interior",
        price: "₦12,500",
        img: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80",
        tag: "Bestseller",
        compatibility: "IS 250, IS 300, IS 350 (2014–2023)"
    }
];

export const CATEGORIES: Category[] = [
    {
        title: "Engine Parts",
        desc: "Filters, belts, gaskets, timing components and complete engine assemblies.",
        count: "340+ parts",
        icon: "⚙️",
        accentClass: "text-amber-400 border-amber-500/20 bg-amber-500/10",
        glowClass: "bg-amber-500"
    },
    {
        title: "Brake Systems",
        desc: "OEM brake pads, discs, callipers, brake fluid and ABS components.",
        count: "210+ parts",
        icon: "🛞",
        accentClass: "text-red-400 border-red-500/20 bg-red-500/10",
        glowClass: "bg-red-500"
    },
    {
        title: "Suspension & Steering",
        desc: "Shock absorbers, control arms, ball joints, tie rods and wheel bearings.",
        count: "190+ parts",
        icon: "🔧",
        accentClass: "text-blue-400 border-blue-500/20 bg-blue-500/10",
        glowClass: "bg-blue-500"
    },
    {
        title: "Electrical",
        desc: "Alternators, starters, sensors, ECUs and lighting components.",
        count: "280+ parts",
        icon: "⚡",
        accentClass: "text-yellow-400 border-yellow-500/20 bg-yellow-500/10",
        glowClass: "bg-yellow-500"
    },
    {
        title: "Body & Exterior",
        desc: "Bumpers, mirrors, panels, grilles and windscreen components.",
        count: "150+ parts",
        icon: "🚗",
        accentClass: "text-emerald-400 border-emerald-500/20 bg-emerald-500/10",
        glowClass: "bg-emerald-500"
    },
    {
        title: "Transmission",
        desc: "Gearbox components, clutch kits, torque converters and gear oils.",
        count: "120+ parts",
        icon: "🔩",
        accentClass: "text-purple-400 border-purple-500/20 bg-purple-500/10",
        glowClass: "bg-purple-500"
    }
];

export const MECHANIC_PERKS: MechanicPerk[] = [
    {
        icon: "🔑",
        title: "Standby — Always Ready",
        desc: "Our certified mechanics are on-site during all business hours. No booking wait — walk in and get your part fitted immediately."
    },
    {
        icon: "🛡️",
        title: "Warranty on Every Fix",
        desc: "All mechanic work comes with a 90-day service warranty. If it fails, we fix it free of charge."
    },
    {
        icon: "📋",
        title: "Genuine Parts Guaranteed",
        desc: "Mechanics only fit parts sourced directly from us — no third-party substitutes, no hidden markups."
    },
    {
        icon: "⚡",
        title: "Same-Day Turnaround",
        desc: "Most routine installations are completed within 2 hours. You drop off, grab lunch, drive home sorted."
    }
];

export const TESTIMONIALS: Testimonial[] = [
    {
        name: "Emeka Okafor",
        role: "Mercedes-Benz E-Class Owner, Lagos",
        rating: 5,
        avatar: "EO",
        text: "Found the exact brake pads my E300 needed with the part number alone. Arrived next day, mechanic fitted them in 45 minutes. This is how it should be done."
    },
    {
        name: "Fatima Al-Hassan",
        role: "Lexus RX 350 Owner, Abuja",
        rating: 5,
        avatar: "FA",
        text: "I was worried about getting fake parts but everything from SurePlug comes with the original packaging and serial numbers. The mechanic even showed me how to verify it."
    },
    {
        name: "Chidi Nwosu",
        role: "Fleet Manager, Port Harcourt",
        rating: 5,
        avatar: "CN",
        text: "We manage six Lexus SUVs for our company. SurePlug handles all our servicing parts and the standby mechanics mean zero downtime. Absolute lifesavers."
    }
];

export const FAQS: FAQ[] = [
    {
        q: "How do I know a part is compatible with my specific vehicle?",
        a: "Every product listing includes a compatibility table with model year ranges and chassis codes. You can also share your 17-digit VIN with our team and we'll confirm the exact match before you order."
    },
    {
        q: "Are your parts genuine OEM or aftermarket?",
        a: "We stock exclusively genuine OEM parts sourced directly from authorised Mercedes-Benz and Lexus suppliers. Every part ships with the original manufacturer packaging and serial number."
    },
    {
        q: "How long does delivery take?",
        a: "In-stock parts are dispatched same day for orders placed before 2 PM. Lagos delivery is 1–2 business days; other states 2–5 business days depending on location."
    },
    {
        q: "Can I bring my car in for same-day fitting?",
        a: "Yes. Our standby mechanics are available during all business hours — no prior booking needed for standard installations. For complex jobs like gearbox or engine work, we recommend calling ahead."
    },
    {
        q: "What if the part I need is not listed on your site?",
        a: "Contact us with your part number or VIN. We handle special orders and can typically source unlisted genuine parts within 3–7 business days through our supplier network."
    },
    {
        q: "Is there a warranty on mechanic work?",
        a: "All installation and repair work by our mechanics carries a 90-day service warranty. Parts carry the original manufacturer warranty, which varies by component — typically 12 months."
    }
];

export const STATS: Stat[] = [
    { val: "5,200+", label: "Genuine Parts" },
    { val: "2", label: "Premium Brands" },
    { val: "15+", label: "Certified Mechanics" },
    { val: "98.7%", label: "Compatibility Rate" }
];

export const HERO_SLIDES: HeroSlide[] = [
    {
        headline: "Genuine Parts.\nExpert Hands.",
        sub: "Authorised Mercedes-Benz and Lexus parts, delivered fast — with standby certified mechanics ready to fit them.",
        img: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=1600&q=80"
    },
    {
        headline: "OEM Only.\nNo faulty.",
        sub: "Every part is sourced directly from authorised suppliers. Original packaging, original serial numbers — always.",
        img: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1600&q=80"
    },
    {
        headline: "Fitted While\nYou Wait.",
        sub: "Our standby mechanics handle everything from brake pads to full suspension overhauls — same day, on site.",
        img: "https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?w=1600&q=80"
    }
];

export const TAG_STYLES: Record<PartTag, string> = {
    "In Stock": "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    "Low Stock": "bg-orange-500/10  text-orange-400  border-orange-500/20",
    "New Arrival": "bg-blue-500/10    text-blue-400    border-blue-500/20",
    Bestseller: "bg-amber-500/10   text-amber-400   border-amber-500/20"
};

export const BRAND_STYLES: Record<PartBrand, string> = {
    "Mercedes-Benz": "bg-zinc-800 text-zinc-300 border-zinc-700",
    Lexus: "bg-zinc-800 text-zinc-300 border-zinc-700"
};

export const FOOTER_LINKS: Record<string, string[]> = {
    Shop: [
        "Mercedes-Benz Parts",
        "Lexus Parts",
        "Engine Parts",
        "Brake Systems",
        "New Arrivals"
    ],
    Service: [
        "Book a Mechanic",
        "Compatibility Check",
        "Special Orders",
        "Warranty Claims"
    ],
    Support: ["Help Center", "Track Order", "Returns Policy", "Contact Us"],
    Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"]
};
