import SectionHeading from "../ui/SectionHeading";
import Card from "../ui/Card";
import ScrollReveal from "../shared/ScrollReveal";
import { Quote } from "lucide-react";

const Testimonials = () => {
    const testimonials = [
        {
            text: "SS Business Enablers transformed our archive room into a searchable cloud database. The speed and accuracy were beyond our expectations.",
            author: "Sarah Johnson",
            role: "CTO, TechCorp",
        },
        {
            text: "Handling sensitive medical records requires extreme caution. SSBE demonstrated the security and compliance we needed.",
            author: "Dr. Michael Chen",
            role: "Director, City Hospital",
        },
        {
            text: "The ROI was immediate. We saved countless man-hours previously spent searching for physical files.",
            author: "Emily Davis",
            role: "Ops Manager, GlobalLogistics",
        },
    ];

    return (
        <section className="py-20 bg-lightGray">
            <div className="container mx-auto px-4 md:px-6">
                <SectionHeading
                    title="What Our Clients Say"
                    subtitle="Testimonials"
                    align="center"
                    className="mb-16"
                />

                <div className="flex md:grid md:grid-cols-3 gap-6 md:gap-8 overflow-x-auto md:overflow-visible pb-8 md:pb-0 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
                    {testimonials.map((testimonial, index) => (
                        <ScrollReveal key={index} delay={index * 0.15} direction="up" className="h-full min-w-[300px] w-[85vw] md:w-auto flex-shrink-0 snap-center">
                            <Card className="h-full relative pt-12">
                                <Quote className="absolute top-8 left-8 text-secondary/20 w-10 h-10" />
                                <p className="text-gray-600 italic mb-8 relative z-10 leading-relaxed">
                                    "{testimonial.text}"
                                </p>
                                <div className="mt-auto flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full flex-shrink-0 overflow-hidden border border-gray-200">
                                        <img
                                            src={
                                                testimonial.author === "Sarah Johnson" ? "/images/testimonials/sarah.png" :
                                                    testimonial.author === "Dr. Michael Chen" ? "/images/testimonials/michael.png" :
                                                        "/images/testimonials/emily.png"
                                            }
                                            alt={testimonial.author}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900">{testimonial.author}</h4>
                                        <span className="text-sm text-secondary font-medium">{testimonial.role}</span>
                                    </div>
                                </div>
                            </Card>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
