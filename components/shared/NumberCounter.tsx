"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface NumberCounterProps {
    end: number;
    duration?: number;
    suffix?: string;
    label?: string;
}

const NumberCounter = ({ end, duration = 2, suffix = "", label }: NumberCounterProps) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (isInView) {
            let startTime: number;
            let animationFrame: number;

            const updateCount = (timestamp: number) => {
                if (!startTime) startTime = timestamp;
                const progress = timestamp - startTime;
                const percentage = Math.min(progress / (duration * 1000), 1);

                // Easing function (easeOutExpo)
                const ease = percentage === 1 ? 1 : 1 - Math.pow(2, -10 * percentage);

                setCount(Math.floor(end * ease));

                if (percentage < 1) {
                    animationFrame = requestAnimationFrame(updateCount);
                }
            };

            animationFrame = requestAnimationFrame(updateCount);
            return () => cancelAnimationFrame(animationFrame);
        }
    }, [isInView, end, duration]);

    return (
        <div ref={ref} className="text-center">
            <div className="text-4xl md:text-5xl font-mono font-bold text-primary mb-2">
                {count}
                {suffix}
            </div>
            {label && <p className="text-sm text-gray-600 uppercase tracking-wider">{label}</p>}
        </div>
    );
};

export default NumberCounter;
