"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Button from "../ui/Button";
import ScrollReveal from "../shared/ScrollReveal";

const HeroSection = () => {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-[#002D62] via-[#0b3d7a] to-[#001f44] text-white pt-20 pb-20 lg:pt-32 lg:pb-32">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10 bg-[url('/images/hero/grid-pattern.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <ScrollReveal direction="left">
                        <div>
                            <div className="inline-block bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold mb-6 border border-white/20">
                                Digital Transformation Partners
                            </div>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                                Welcome to SS Business Enablers Pvt Ltd (SSBE)
                            </h1>
                            <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed max-w-xl">
                                At SSBE, we specialize in transforming paper-heavy workflows into organized digital systems that businesses can trust — saving time, space, and costs while enhancing data visibility and operational excellence.
                            </p>

                            <div className="grid grid-cols-2 sm:flex sm:flex-row gap-3 sm:gap-4 mb-10 w-full md:w-auto">
                                <Link href="/contact" className="w-full sm:w-auto">
                                    <Button size="lg" fullWidth rightIcon={<ArrowRight size={20} className="w-4 h-4 md:w-5 md:h-5" />} className="text-sm md:text-base px-3 md:px-6">
                                        Contact Us
                                    </Button>
                                </Link>
                                <Link href="/services" className="w-full sm:w-auto">
                                    <Button variant="outline" size="lg" fullWidth className="text-white border-white hover:bg-white hover:text-primary text-sm md:text-base px-3 md:px-6">
                                        Our Services
                                    </Button>
                                </Link>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                {["ISO 27001 Certified", "NASSCOM Member", "99.9% Accuracy", "24/7 Support"].map((item) => (
                                    <div key={item} className="flex items-center gap-2">
                                        <CheckCircle2 size={18} className="text-secondary" />
                                        <span className="text-sm font-medium">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </ScrollReveal>

                    {/* Right Image/Graphic */}
                    <ScrollReveal direction="right" delay={0.2}>
                        <div className="relative">
                            <div className="absolute -inset-4 bg-secondary/20 rounded-2xl blur-xl" />
                            <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-2 aspect-video flex items-center justify-center overflow-hidden shadow-2xl">
                                <img
                                    src="/images/hero/dashboard.png"
                                    alt="Operational Excellence Dashboard"
                                    className="w-full h-full object-cover rounded-xl opacity-90 hover:opacity-100 transition-opacity duration-500"
                                />
                            </div>

                            {/* Floating Elements Animation */}
                            <div className="absolute top-10 right-10 p-3 bg-white/10 backdrop-blur-md rounded-lg border border-white/20 animate-bounce duration-[3000ms]">
                                <p className="text-xs font-mono">Scanning...</p>
                            </div>
                            <div className="absolute bottom-10 left-10 p-3 bg-white/10 backdrop-blur-md rounded-lg border border-white/20 animate-pulse">
                                <p className="text-xs font-mono">Digitized</p>
                            </div>
                        </div>
                    </ScrollReveal>
                </div >
            </div >
        </section >
    );
};

export default HeroSection;
