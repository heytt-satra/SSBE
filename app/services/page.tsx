import ServiceDetail from "@/components/services/ServiceDetail";
import IndustryIcons from "@/components/services/IndustryIcons";
import ContactCTA from "@/components/home/ContactCTA";
import SectorsSection from "@/components/home/SectorsSection";
import ScrollReveal from "@/components/shared/ScrollReveal";

export default function ServicesPage() {
    const services = [
        {
            title: "Document Scanning & Digitization",
            description: "Convert physical records into high-quality digital files with indexing and secure storage. Transform your archives into searchable digital repositories that boost speed and accessibility.",
            features: ["Bulk Document Scanning", "OCR & Intelligent Capture", "Indexing & Classification", "Specialty Document Scanning"],
            image: "/images/services/scanning.png"
        },
        {
            title: "Document Management Software Solutions",
            description: "Implement robust platforms that centralize, organize, and streamline document workflows, reducing manual effort and improving compliance. Integrated systems include cloud-ready repositories and workflow automation.",
            features: ["Optical Character Recognition (OCR)", "Access Control (RBAC)", "Audit Trails for compliance", "Workflow Automation"],
            image: "/images/services/dms.png"
        },
        {
            title: "Health Claim Processing Services",
            description: "We provide end-to-end medical and health claims processing support — from data capture to adjudication and reporting — ensuring faster cycle times and operational accuracy.",
            features: ["Data capture from claim forms", "Eligibility verification", "Coding and adjudication support", "Fraud detection assistance"],
            image: "/images/services/health.png"
        },
        {
            title: "Crop Insurance QC & Data Services",
            description: "Comprehensive quality control for crop insurance documentation, including verification, validation, and structured data extraction. We help insurers meet strict government turnaround times.",
            features: ["Verification & Validation", "Structured data extraction", "Yield data entry quality checks", "Farmer application verification"],
            image: "/images/services/health.png"
        },
        {
            title: "Data Processing & Entry Projects",
            description: "Expert teams handle large-scale data entry, cleansing, tagging, and conversion tasks with precision. Whether digitizing forms or automating workflows, we improve your data ecosystems.",
            features: ["High-accuracy double-key entry", "Data cleansing and tagging", "Form processing", "E-book and catalog creation"],
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "Manpower Management Solutions",
            description: "Flexible staffing solutions tailored to your data operation’s needs — from short-term projects to long-term back-office support — with trained professionals who ensure consistency and quality.",
            features: ["Vetted Data Entry Operators (DEOs)", "Record Keepers", "Project Managers", "Long-term deployment"],
            image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "Government Sector Solutions",
            description: "Secure and compliant document services for government departments, including records digitization, archiving, and regulated data processing frameworks tailored to public sector requirements.",
            features: ["Land record digitization", "E-governance project support", "Secure handling of sensitive citizen data", "Compliance with government interoperability standards"],
            image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80"
        },
    ];

    return (
        <div className="flex flex-col min-h-screen">
            {/* Page Header */}
            <section className="bg-primary text-white py-20 text-center">
                <div className="container mx-auto px-4">
                    <ScrollReveal direction="up">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">Services offered</h1>
                        <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                            Comprehensive digitization and data solutions tailored to your industry needs.
                        </p>
                    </ScrollReveal>
                </div>
            </section>

            {/* Service Sections */}
            {services.map((service, index) => (
                <ServiceDetail
                    key={service.title}
                    title={service.title}
                    description={service.description}
                    features={service.features}
                    imageMatch={service.image}
                    reversed={index % 2 !== 0}
                    background={index % 2 === 0 ? "white" : "light"}
                />
            ))}

            <div className="bg-lightGray">
                <SectorsSection />
            </div>

            <IndustryIcons />

            <ContactCTA />
        </div>
    );
}
