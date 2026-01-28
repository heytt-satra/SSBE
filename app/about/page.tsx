import SectionHeading from "@/components/ui/SectionHeading";
import WhyChooseUs from "@/components/about/WhyChooseUs";
import Certifications from "@/components/about/Certifications";
import Leadership from "@/components/about/Leadership";

import ScrollReveal from "@/components/shared/ScrollReveal";
import Image from "next/image";

export default function AboutPage() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Page Header */}
            <section className="bg-primary text-white py-20 pb-32">
                <div className="container mx-auto px-4 md:px-6 text-center">
                    <ScrollReveal direction="up">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">About SSBE</h1>
                        <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                            Empowering businesses through digital transformation. We help organizations transition to a paperless future with security, efficiency, and precision.
                        </p>
                    </ScrollReveal>
                </div>
            </section>

            {/* Main Content / Who We Are Detailed */}
            <section className="py-20 -mt-20 bg-white rounded-t-[3rem] relative z-10">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <ScrollReveal direction="right">
                            <div className="relative h-[400px] w-full rounded-2xl overflow-hidden shadow-2xl bg-gray-100">
                                <img
                                    src="/images/story/our-story.png"
                                    alt="SSBE Team"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </ScrollReveal>

                        <ScrollReveal direction="left">
                            <div>
                                <SectionHeading title="Our Story" subtitle="Who We Are" />
                                <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
                                    <p>
                                        SS Business Enablers Pvt Ltd (SSBE) is a tech-led solutions provider dedicated to supporting organizations in effectively managing their document and data workflows. With deep experience in document digitization, indexing, data processing, our mission is to empower clients globally to stay agile, compliant, and data-intelligent.
                                    </p>
                                    <p>
                                        Our journey began with a simple mission: to eliminate the burden of paper and manual processes so businesses can focus on what matters most — growth and innovation.
                                    </p>
                                    <p>
                                        Our vision is to be the trusted partner for digital document solutions — leading with innovation, integrity, and measurable results.
                                    </p>
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            <WhyChooseUs />

            <Certifications />



            <Leadership />
        </div>
    );
}
