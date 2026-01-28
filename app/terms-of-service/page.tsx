
import SectionHeading from "@/components/ui/SectionHeading";

export default function TermsOfService() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Header */}
            <section className="bg-primary text-white py-16">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold mb-4">Terms of Service</h1>
                    <p className="text-xl text-blue-100">Effective Date: [Insert Date]</p>
                </div>
            </section>

            {/* Content */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6 max-w-4xl text-gray-700 leading-relaxed space-y-8">

                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Overview</h2>
                        <p>These Terms of Service (“Terms”) govern access to and use of the SS Business Enablers Private Limited website (“Website”). The Website is an informational website intended to present information about SSBE’s business, services, capabilities, and statutory disclosures. The Website does not provide interactive, transactional, or user-specific functionality and is made available for general informational purposes only.</p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Acceptance of Terms</h2>
                        <p>By accessing or using the Website, you acknowledge that you have read and understood these Terms and agree to use the Website in accordance with them and the accompanying Privacy Policy. These Terms apply to all visitors and users of the Website.</p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Definitions</h2>
                        <ul className="list-disc pl-6 space-y-1">
                            <li><strong>“Company”</strong> refers to SS Business Enablers Private Limited.</li>
                            <li><strong>“Website”</strong> refers to the publicly accessible informational website operated by SSBE.</li>
                            <li><strong>“User”</strong> refers to any individual or entity accessing the Website.</li>
                            <li><strong>“Content”</strong> includes text, graphics, images, logos, documents, and other materials displayed on the Website.</li>
                            <li><strong>“Services”</strong> refers to SSBE’s business services, which are offered separately and governed by formal written agreements.</li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Use of the Website</h2>
                        <p className="mb-4">The Website is provided solely for informational purposes. No services are delivered, enabled, or transacted through the Website. Accessing or viewing the Website does not create a business, contractual, advisory, or professional relationship. Any engagement of SSBE’s services is subject to a separate written agreement. Content published on the Website should not be interpreted as legal, financial, or professional advice.</p>
                        <p>SSBE may update, modify, or discontinue any part of the Website at its discretion.</p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">5. User Obligations</h2>
                        <p className="mb-2">When accessing the Website, you agree to:</p>
                        <ul className="list-disc pl-6 mb-4 space-y-1">
                            <li>Use the Website only for lawful and legitimate purposes</li>
                            <li>Refrain from attempting unauthorized access to systems, servers, or data</li>
                            <li>Not copy, reproduce, scrape, redistribute, or reuse Website content without permission</li>
                            <li>Avoid actions that may impair Website availability, security, or performance</li>
                        </ul>
                        <p>SSBE reserves the right to take appropriate measures in response to misuse of the Website.</p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Intellectual Property Rights</h2>
                        <p className="mb-4">All Content displayed on the Website, including but not limited to text and written materials, logos, trademarks, and branding elements, images and photographs, and Website layout, structure, and design is the exclusive intellectual property of SS Business Enablers Private Limited, unless explicitly stated otherwise.</p>
                        <p>No Content may be copied, reproduced, distributed, or reused without prior written authorization from SSBE.</p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Limitation of Liability</h2>
                        <p className="mb-4">The Website is provided on an “as is” and “as available” basis.</p>
                        <p className="mb-4">To the maximum extent permitted by applicable law:</p>
                        <ul className="list-disc pl-6 space-y-1">
                            <li>SSBE makes no warranties regarding accuracy, completeness, or availability of Website Content</li>
                            <li>SSBE shall not be liable for any direct, indirect, incidental, or consequential losses arising from use of or reliance on the Website</li>
                            <li>SSBE is not responsible for third-party websites or external links referenced on the Website</li>
                        </ul>
                        <p className="mt-4">Use of the Website is at your discretion and risk.</p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Dispute Resolution</h2>
                        <p>In the event of any dispute arising from or relating to use of the Website, the parties will attempt to resolve the matter through good-faith discussions. If unresolved, the dispute shall be governed by the jurisdiction specified below. This clause does not apply to commercial or service-related agreements, which are governed by separate contractual terms.</p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Governing Law</h2>
                        <p>These Terms shall be governed by and interpreted in accordance with the laws of India. Any legal proceedings related to these Terms shall be subject to the exclusive jurisdiction of courts located in India.</p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Changes to Terms</h2>
                        <p>SSBE may revise or update these Terms from time to time to reflect changes in legal, regulatory, or operational requirements. Updated Terms will be published on this page with a revised effective date. Continued access to the Website indicates awareness of the updated Terms.</p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Contact Information</h2>
                        <p className="mb-4">For questions or clarifications regarding these Terms, please contact:</p>
                        <p className="font-semibold">SS Business Enablers Private Limited</p>
                        <p>Email: info@ssbe.co.in</p>
                        <p>Address: Neelkant Business Park, Unit No D- 210, 2nd Floor, Nathani Road, Near Vidhya Vihar Railway Station, Vidhya Vihar- West, Mumbai - 400086</p>
                    </div>

                </div>
            </section>
        </div>
    );
}
