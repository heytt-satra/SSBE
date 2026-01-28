import * as React from "react";
import Card from "./Card";
import { LucideIcon } from "lucide-react";

interface IconCardProps {
    icon: LucideIcon;
    title: string;
    description?: string;
    className?: string;
    iconColor?: string;
    iconBgColor?: string;
}

const IconCard = ({
    icon: Icon,
    title,
    description,
    className = "",
    iconColor = "text-primary",
    iconBgColor = "", // Deprecated/Overridden for now to enforce new style, or keep for fallback
}: IconCardProps) => {
    return (
        <Card className={`flex flex-col items-start h-full group hover:shadow-xl transition-all duration-300 border-transparent hover:border-primary/10 ${className}`}>
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 group-hover:from-primary group-hover:to-secondary transition-all duration-300 shadow-sm">
                <Icon className="w-7 h-7 text-primary group-hover:text-white transition-colors duration-300" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-primary transition-colors">{title}</h3>
            {description && (
                <p className="text-gray-600 leading-relaxed text-sm">
                    {description}
                </p>
            )}
        </Card>
    );
};

export default IconCard;
