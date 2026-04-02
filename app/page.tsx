"use client";

import { useState, useEffect } from "react";

import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import HowItWorksSection from "../components/HowItWorksSection";
import FeaturedPartsSection from "../components/FeaturedPartsSection";
import CategoriesSection from "../components/CategoriesSection";
import BrandsSection from "../components/BrandsSection";
import MechanicsSection from "../components/MechanicsSection";
import TestimonialsSection from "../components/TestimonialsSection";
import FAQSection from "../components/FAQSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";

export default function HomePage() {
    const [scrolled, setScrolled] = useState<boolean>(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 60);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <main className="bg-zinc-950 min-h-screen">
            <Navbar scrolled={scrolled} />
            <HeroSection />
            <HowItWorksSection />
            <FeaturedPartsSection />
            <CategoriesSection />
            <BrandsSection />
            <MechanicsSection />
            <TestimonialsSection />
            <FAQSection />
            <ContactSection />
            <Footer />
        </main>
    );
}
