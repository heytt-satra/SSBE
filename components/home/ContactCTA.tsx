import Link from "next/link";
import Button from "../ui/Button";

const ContactCTA = () => {
    return (
        <section className="py-20 bg-primary text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10 bg-[url('/images/hero/grid-pattern.svg')]" />

            <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                    Ready to transform your documents and data workflows?
                </h2>
                <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
                    Reach out to our team for a consultation or a custom quote for your digitization or data processing project within 24 hours.
                </p>
                <Link href="/contact">
                    <Button variant="outline" size="lg" className="bg-white text-primary border-white hover:bg-gray-100 hover:text-primary hover:border-white shadow-lg">
                        CONTACT US NOW
                    </Button>
                </Link>
            </div>
        </section>
    );
};

export default ContactCTA;
