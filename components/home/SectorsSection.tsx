import Link from "next/link";
import { Landmark, Briefcase, Stethoscope, Truck, Building, Factory, Smartphone, Globe } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Card from "../ui/Card";
import ScrollReveal from "../shared/ScrollReveal";

const SectorsSection = () => {
    const industries = [
        { name: "Banking & Finance", icon: Landmark },
        { name: "Insurance", icon: Briefcase },
        { name: "Healthcare", icon: Stethoscope },
        { name: "Logistics", icon: Truck },
        { name: "Real Estate", icon: Building },
        { name: "Manufacturing", icon: Factory },
        { name: "Telecom", icon: Smartphone },
        { name: "Government", icon: Globe },
    ];

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <SectionHeading
                    title="Sectors Serviced"
                    subtitle="Industries We Serve"
                    align="center"
                    className="mb-16"
                />

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-3xl mx-auto">
                    {industries.map((industry, index) => (
                        <ScrollReveal key={industry.name} delay={index * 0.05} direction="up" width="100%">
                            <Card className="flex flex-col items-center justify-center text-center p-4 md:p-6 w-full aspect-square hover:border-primary/30 hover:shadow-lg group cursor-pointer transition-all duration-300">
                                <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl flex items-center justify-center mb-3 md:mb-6 text-gray-600 shadow-inner group-hover:from-primary group-hover:to-secondary group-hover:text-white group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shrink-0">
                                    <industry.icon size={24} className="md:w-8 md:h-8" />
                                </div>
                                <h3 className="font-bold text-gray-800 group-hover:text-primary transition-colors text-sm md:text-lg leading-tight">
                                    {industry.name}
                                </h3>
                            </Card>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SectorsSection;
