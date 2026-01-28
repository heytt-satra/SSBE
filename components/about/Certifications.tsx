import SectionHeading from "../ui/SectionHeading";
import ScrollReveal from "../shared/ScrollReveal";

const Certifications = () => {
    const certifications = [
        { name: "ISO 27001", color: "bg-blue-100 text-blue-800" },
        { name: "ISO 9001", color: "bg-green-100 text-green-800" },
        { name: "NASSCOM Member", color: "bg-purple-100 text-purple-800" },
        { name: "GDPR Compliant", color: "bg-orange-100 text-orange-800" },
    ];

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-12">
                    <div className="md:w-1/3">
                        <SectionHeading
                            title="Accreditations & Certifications"
                            subtitle="Our Standards"
                            className="mb-6"
                        />
                        <p className="text-gray-600 leading-relaxed">
                            We are committed to maintaining the highest standards of quality and security. Our certifications reflect our dedication to excellence and continuous improvement in all our processes.
                        </p>
                    </div>

                    <div className="md:w-2/3 grid grid-cols-2 lg:grid-cols-4 gap-6">
                        {certifications.map((cert, index) => (
                            <ScrollReveal key={cert.name} delay={index * 0.1} direction="left">
                                <div className={`aspect-square rounded-full flex items-center justify-center p-6 text-center shadow-sm border border-transparent hover:border-gray-200 transition-all ${cert.color}`}>
                                    <span className="font-bold text-lg">{cert.name}</span>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Certifications;
