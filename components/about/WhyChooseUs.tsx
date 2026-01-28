import { ShieldCheck, Crosshair, HeartHandshake, Zap } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import IconCard from "../ui/IconCard";
import ScrollReveal from "../shared/ScrollReveal";

const WhyChooseUs = () => {
    const values = [
        {
            icon: Crosshair,
            title: "Quality & Precision",
            description: "Every project undergoes rigorous QA, ensuring accuracy and consistency in all deliverables.",
            color: "text-blue-600",
            bg: "bg-blue-50"
        },
        {
            icon: ShieldCheck,
            title: "Security & Compliance",
            description: "Strong data protection frameworks to safeguard sensitive and regulated information.",
            color: "text-green-600",
            bg: "bg-green-50"
        },
        {
            icon: HeartHandshake,
            title: "Dedicated Support",
            description: "Responsive assistance throughout the engagement lifecycle.",
            color: "text-purple-600",
            bg: "bg-purple-50"
        },
        {
            icon: Zap,
            title: "Cutting-Edge Technology",
            description: "Leveraging OCR, intelligent processing engines, and automated tools for faster throughput and searchable digital assets.",
            color: "text-orange-600",
            bg: "bg-orange-50"
        },
    ];

    return (
        <section className="py-20 bg-lightGray">
            <div className="container mx-auto px-4 md:px-6">
                <SectionHeading
                    title="Why Choose Us?"
                    subtitle="Our Value Proposition"
                    align="center"
                    className="mb-16"
                />

                <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 overflow-x-auto md:overflow-visible pb-8 md:pb-0 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
                    {values.map((value, index) => (
                        <ScrollReveal key={value.title} delay={index * 0.1} direction="up" className="h-full min-w-[300px] md:min-w-0 md:w-auto flex-shrink-0 snap-center">
                            <IconCard
                                icon={value.icon}
                                title={value.title}
                                description={value.description}
                                iconColor={value.color}
                                iconBgColor={value.bg}
                                className="h-full"
                            />
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
