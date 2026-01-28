import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Award, Target, ThumbsUp, ArrowRight } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import IconCard from "../ui/IconCard";
import Button from "../ui/Button";

const WhoWeAreSection = () => {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* Left Image */}
                    <div className="relative group">
                        <div className="absolute -inset-4 bg-primary/10 rounded-2xl rotate-2 group-hover:rotate-1 transition-transform duration-500" />
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-100 h-96 bg-gray-200">
                            <img
                                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                                alt="Debug Placeholder"
                                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                    </div>

                    {/* Right Content */}
                    <div>
                        <SectionHeading
                            title="Who We Are?"
                            subtitle="Our Story"
                        />
                        <div className="space-y-6 text-gray-600 leading-relaxed mb-8">
                            <p>
                                SS Business Enablers Pvt Ltd (SSBE) is a tech-led solutions provider dedicated to supporting organizations in effectively managing their document and data workflows. With deep experience in document digitization, indexing, data processing, our mission is to empower clients globally to stay agile, compliant, and data-intelligent.
                            </p>
                        </div>

                        <Link href="/about">
                            <Button variant="secondary" rightIcon={<ArrowRight size={18} />}>
                                View More About Us
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhoWeAreSection;
