import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";
import FAQ from "@/components/contact/FAQ";
import ScrollReveal from "@/components/shared/ScrollReveal";

export default function ContactPage() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Header */}
            <section className="bg-primary text-white py-20 text-center">
                <div className="container mx-auto px-4">
                    <ScrollReveal direction="up">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
                        <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                            Get in touch with our team for a free consultation and quote.
                        </p>
                    </ScrollReveal>
                </div>
            </section>

            {/* Contact Content */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid lg:grid-cols-2 gap-16">
                        {/* Left Column: Info & Map */}
                        <ScrollReveal direction="right">
                            <ContactInfo />
                        </ScrollReveal>

                        {/* Right Column: Form */}
                        <ScrollReveal direction="left" delay={0.2}>
                            <ContactForm />
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            <FAQ />
        </div>
    );
}
