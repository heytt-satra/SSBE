import { Scan, Database, FileHeart, Keyboard, Users, Building2, ArrowRight } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import IconCard from "../ui/IconCard";
import Button from "../ui/Button";
import ScrollReveal from "../shared/ScrollReveal";
import Link from "next/link";

const ServicesPreview = () => {
    const services = [
        {
            icon: Scan,
            title: "Document Scanning",
            description: "High-volume bulk scanning services with OCR for searchable, indexed digital archives.",
            image: "/images/services/scanning.png"
        },
        {
            icon: Database,
            title: "DMS Solutions",
            description: "Custom Document Management Software to organize, store, and retrieve files instantly.",
            image: "/images/services/dms.png"
        },
        {
            icon: FileHeart,
            title: "Health Claims Processing",
            description: "End-to-end processing of health insurance claims with high speed and accuracy.",
            image: "/images/services/health.png"
        },
        {
            icon: Keyboard,
            title: "Data Processing",
            description: "Comprehensive data entry, cleansing, and formatting services for large datasets.",
            image: "/images/services/dms.png" // Reusing DMS image for abstract data match
        },
        {
            icon: Users,
            title: "Manpower Solutions",
            description: "Skilled data entry operators and technical staff for onsite deployment.",
            image: "/images/story/our-story.png" // Reusing team image
        },
        {
            icon: Building2,
            title: "Government Solutions",
            description: "Specialized digitization and e-governance services for public sector agencies.",
            image: "/images/services/scanning.png" // Reusing scanning for infrastructure vibe
        },
    ];

    return (
        <section className="py-20 bg-lightGray">
            <div className="container mx-auto px-4 md:px-6">
                <SectionHeading
                    title="Our Services"
                    subtitle="What We Do"
                    align="center"
                    className="mb-12"
                />

                <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12 overflow-x-auto md:overflow-visible pb-8 md:pb-0 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
                    {services.map((service, index) => (
                        <ScrollReveal key={service.title} delay={index * 0.1} direction="up" className="h-full min-w-[300px] w-[85vw] md:w-auto flex-shrink-0 snap-center">
                            <div className="h-full bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group flex flex-col">
                                <div className="h-48 overflow-hidden relative">
                                    <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/0 transition-colors z-10" />
                                    <img
                                        src={service.image}
                                        alt={service.title}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute bottom-[-24px] right-6 w-12 h-12 bg-white rounded-xl shadow-lg flex items-center justify-center z-20">
                                        <service.icon className="w-6 h-6 text-primary" />
                                    </div>
                                </div>
                                <div className="p-6 pt-8 flex-grow flex flex-col">
                                    <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-primary transition-colors">{service.title}</h3>
                                    <p className="text-gray-600 leading-relaxed text-sm flex-grow">
                                        {service.description}
                                    </p>
                                    <div className="mt-6 pt-4 border-t border-gray-100">
                                        <span className="text-primary text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                                            Learn more <ArrowRight size={14} />
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>

                <div className="text-center">
                    <Link href="/services">
                        <Button variant="outline" rightIcon={<ArrowRight size={16} />}>View All Services</Button>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default ServicesPreview;
