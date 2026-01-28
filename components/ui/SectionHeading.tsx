import * as React from "react";

interface SectionHeadingProps {
    title: string;
    subtitle?: string;
    align?: "left" | "center" | "right";
    className?: string;
    lightMode?: boolean;
}

const SectionHeading = ({
    title,
    subtitle,
    align = "left",
    className = "",
    lightMode = false,
}: SectionHeadingProps) => {
    const alignment = {
        left: "text-left items-start",
        center: "text-center items-center",
        right: "text-right items-end",
    };

    return (
        <div className={`flex flex-col mb-12 ${alignment[align]} ${className}`}>
            {subtitle && (
                <span className={`text-sm font-semibold tracking-wider uppercase mb-2 ${lightMode ? "text-gray-300" : "text-secondary"}`}>
                    {subtitle}
                </span>
            )}
            <h2 className={`text-3xl md:text-4xl font-bold ${lightMode ? "text-white" : "text-primary"}`}>
                {title}
            </h2>
            <div className={`w-20 h-1 mt-4 rounded-full ${lightMode ? "bg-secondary" : "bg-primary"}`} />
        </div>
    );
};

export default SectionHeading;
