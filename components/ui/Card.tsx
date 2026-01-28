import * as React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    hoverEffect?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
    ({ className = "", hoverEffect = true, children, ...props }, ref) => {
        const hoverClass = hoverEffect
            ? "hover:-translate-y-1 hover:shadow-xl transition-all duration-300 ease-in-out"
            : "";

        return (
            <div
                ref={ref}
                className={`bg-white rounded-lg p-8 shadow-sm border border-gray-100 ${hoverClass} ${className}`}
                {...props}
            >
                {children}
            </div>
        );
    }
);

Card.displayName = "Card";

export default Card;
