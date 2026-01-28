"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import ScrollReveal from "../shared/ScrollReveal";

const FAQ = () => {
    const faqs = [
        {
            question: "What is your typical turnaround time for bulk scanning projects?",
            answer: "Turnaround time depends on the volume and condition of documents. However, for a standard project of 100,000 pages, we typically complete scanning, indexing, and QC within 2-3 weeks."
        },
        {
            question: "Is your digitization process secure?",
            answer: "Yes, we are ISO 27001 certified for information security. We use secure facilities, encrypted transfers, and strict access controls to ensure your data remains confidential throughout the process."
        },
        {
            question: "Can you scan large format documents like blueprints?",
            answer: "Absolutely. We have specialized wide-format scanners capable of digitizing engineering drawings, architectural blueprints, and maps up to A0 size with high resolution."
        },
        {
            question: "Do you provide onsite digitization services?",
            answer: "Yes, for sensitive or non-transferable documents, we can deploy a team and equipment to your premises to carry out the digitization process onsite."
        },
        {
            question: "What output formats do you support?",
            answer: "We deliver files in all standard formats including PDF, PDF/A (searchable), TIFF, JPEG, and can integrate directly into your existing DMS or ERP systems."
        },
    ];

    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="py-20 bg-lightGray">
            <div className="container mx-auto px-4 md:px-6 max-w-4xl">
                <SectionHeading
                    title="Frequently Asked Questions"
                    subtitle="Common Queries"
                    align="center"
                    className="mb-12"
                />

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <ScrollReveal key={index} delay={index * 0.05} direction="up" width="100%">
                            <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden cursor-pointer"
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}>
                                <div className="flex justify-between items-center p-6 bg-white hover:bg-gray-50 transition-colors">
                                    <h3 className="font-semibold text-gray-900 text-lg">{faq.question}</h3>
                                    <div className={`p-1 rounded-full ${openIndex === index ? "bg-primary text-white" : "bg-gray-100 text-gray-500"}`}>
                                        {openIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                                    </div>
                                </div>

                                <div className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? "max-h-40 py-4 opacity-100 border-t border-gray-100" : "max-h-0 opacity-0"}`}>
                                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
