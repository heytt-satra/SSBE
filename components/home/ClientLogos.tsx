"use client";

import { useRef, useEffect, useState } from "react";
import SectionHeading from "../ui/SectionHeading";

const ClientLogos = () => {
    // In a real implementation, we'd use a repeating list of logo images
    const logos = Array.from({ length: 8 }).map((_, i) => ({
        id: i,
        label: `Client ${i + 1}`,
        logo: `/images/clients/logo${(i % 4) + 1}.png`
    }));

    const scrollRef = useRef<HTMLDivElement>(null);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        const scrollContainer = scrollRef.current;
        if (!scrollContainer) return;

        let animationFrameId: number;

        const scroll = () => {
            if (!isPaused && scrollContainer) {
                if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth / 3) {
                    scrollContainer.scrollLeft = 0;
                } else {
                    scrollContainer.scrollLeft += 1.5; // Increased speed from 0.5 to 1.5
                }
            }
            animationFrameId = requestAnimationFrame(scroll);
        };

        animationFrameId = requestAnimationFrame(scroll);
        return () => cancelAnimationFrame(animationFrameId);
    }, [isPaused]);

    return (
        <section className="py-16 bg-gradient-to-br from-[#0b1221] to-[#1a253a] text-white">
            <div className="container mx-auto px-4 text-center mb-12">
                <h2 className="text-2xl font-bold opacity-80">Trusted by Industry Leaders</h2>
            </div>

            <div
                className="relative flex overflow-hidden group"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                onTouchStart={() => setIsPaused(true)}
                onTouchEnd={() => setIsPaused(false)}
            >
                <div
                    ref={scrollRef}
                    className="flex gap-8 px-8 min-w-full overflow-x-auto md:overflow-hidden scrollbar-hide"
                    style={{ scrollBehavior: 'auto' }} // Ensure immediate update for loop
                >
                    {/* Triple the items for smooth infinite loop visual */}
                    {[...logos, ...logos, ...logos, ...logos].map((logo, index) => (
                        <div
                            key={`${logo.id}-${index}`}
                            className="flex items-center justify-center h-24 w-48 bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm opacity-60 hover:opacity-100 transition-all duration-300 shrink-0 select-none overflow-hidden p-4"
                        >
                            <img src={logo.logo} alt={logo.label} className="max-w-full max-h-full object-contain filter grayscale hover:grayscale-0 transition-all duration-300" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ClientLogos;
