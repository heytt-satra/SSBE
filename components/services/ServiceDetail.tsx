import Link from "next/link";
import { Check } from "lucide-react";
import Button from "../ui/Button";
import ScrollReveal from "../shared/ScrollReveal";

interface ServiceDetailProps {
    title: string;
    description: string;
    features: string[];
    imageMatch?: string; // Placeholder for image logic
    reversed?: boolean;
    background?: "white" | "light";
}

const ServiceDetail = ({
    title,
    description,
    features,
    imageMatch,
    reversed = false,
    background = "white",
}: ServiceDetailProps) => {
    return (
        <section className={`py-20 ${background === "light" ? "bg-lightGray" : "bg-white"}`}>
            <div className="container mx-auto px-4 md:px-6">
                <div className={`flex flex-col lg:flex-row gap-12 items-center ${reversed ? "lg:flex-row-reverse" : ""}`}>

                    {/* Content Side */}
                    <div className="flex-1">
                        <ScrollReveal direction={reversed ? "left" : "right"}>
                            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary">{title}</h2>
                            <div className="w-20 h-1 bg-secondary rounded-full mb-8" />
                            <p className="text-gray-600 text-lg leading-relaxed mb-8">
                                {description}
                            </p>

                            <ul className="space-y-4 mb-10">
                                {features.map((feature) => (
                                    <li key={feature} className="flex items-start gap-3">
                                        <div className="mt-1 bg-secondary/10 p-1 rounded-full">
                                            <Check size={16} className="text-secondary" />
                                        </div>
                                        <span className="text-gray-700 font-medium">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <Link href="/contact">
                                <Button>Get a Quote</Button>
                            </Link>
                        </ScrollReveal>
                    </div>

                    {/* Image Side */}
                    <div className="flex-1 w-full">
                        <ScrollReveal direction={reversed ? "right" : "left"} delay={0.2} width="100%">
                            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-xl bg-gray-200 group">
                                {imageMatch ? (
                                    <img
                                        src={imageMatch}
                                        alt={`${title} Illustration`}
                                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                                    />
                                ) : (
                                    <div className="absolute inset-0 bg-primary/5 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                                        <span className="text-gray-400 font-bold text-xl">{title} Image</span>
                                    </div>
                                )}
                            </div>
                        </ScrollReveal>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default ServiceDetail;
