
import SectionHeading from "@/components/ui/SectionHeading";

export default function PrivacyPolicy() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Header */}
            <section className="bg-primary text-white py-16">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
                    <p className="text-xl text-blue-100">Effective Date: [Insert Date]</p>
                </div>
            </section>

            {/* Content */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6 max-w-4xl text-gray-700 leading-relaxed space-y-8">

                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Introduction</h2>
                        <h3 className="text-xl font-semibold mb-2">1.1 Who We Are</h3>
                        <p className="mb-4">
                            SS Business Enablers Private Limited (“SSBE”) is a business process and digital operations services company providing services such as insurance operations support, document digitization, data entry, and manpower deployment. This Privacy Policy applies to SSBE’s publicly accessible informational website.
                        </p>
                        <h3 className="text-xl font-semibold mb-2">1.2 Purpose of This Policy</h3>
                        <p>
                            This Privacy Policy explains how information is handled when you visit our Website. The Website is informational in nature and does not collect personal information directly from visitors. SSBE is committed to transparency, minimal data handling, and protecting any information that may be shared with us through off-Website, user-initiated communication.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Information We Collect</h2>
                        <p className="mb-4">
                            SSBE does not actively collect personal information through forms, submissions, or interactive elements on this Website. Information may be handled only in the following limited and clearly defined ways.
                        </p>
                        <h3 className="text-xl font-semibold mb-2">2.1 Personal Data</h3>
                        <p className="mb-2">The Website itself does not collect personal data.</p>
                        <p className="mb-2">SSBE may receive personal information only if you voluntarily initiate communication outside the Website, such as via email, telephone, or formal business correspondence. This information may include:</p>
                        <ul className="list-disc pl-6 mb-4 space-y-1">
                            <li>Name</li>
                            <li>Company or organization name</li>
                            <li>Email address</li>
                            <li>Phone number</li>
                            <li>Information voluntarily included in your communication</li>
                        </ul>
                        <p>Providing such information is entirely voluntary and not a requirement for using the Website.</p>

                        <h3 className="text-xl font-semibold mb-2 mt-4">2.2 Technical / Usage Data</h3>
                        <p className="mb-2">When you visit the Website, limited technical information may be collected automatically at the infrastructure level, such as:</p>
                        <ul className="list-disc pl-6 mb-4 space-y-1">
                            <li>IP address</li>
                            <li>Browser type and version</li>
                            <li>Device type (mobile, tablet, laptop, desktop)</li>
                            <li>Operating system</li>
                            <li>Pages viewed and general navigation patterns</li>
                        </ul>
                        <p>This information is non-identifying, collected in an aggregated manner, and used only for basic Website performance, security, and reliability purposes.</p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">3. How We Use Information</h2>
                        <p className="mb-4">SSBE does not use the Website to collect, process, or store personal information.</p>
                        <p className="mb-4">Any personal information received by SSBE arises only from off-Website communication initiated by you and may be used strictly for the following purposes:</p>
                        <ul className="list-disc pl-6 mb-4 space-y-1">
                            <li>Responding to business enquiries</li>
                            <li>Conducting preliminary discussions related to SSBE’s services</li>
                            <li>Maintaining records of business communications</li>
                            <li>Complying with applicable legal or regulatory obligations</li>
                        </ul>
                        <p>SSBE does not perform marketing automation, conduct behavioral profiling, track users across websites, engage in unsolicited outreach, or sell, rent, or trade personal information.</p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Data Retention</h2>
                        <p className="mb-4">As the Website does not directly collect personal data, SSBE does not maintain personal data records derived from Website usage.</p>
                        <p>Any personal information voluntarily shared with SSBE through off-Website communication channels is retained only for as long as reasonably necessary to respond to the communication or enquiry, or fulfill contractual, legal, or regulatory requirements. Once such information is no longer required, it is securely deleted or anonymized in accordance with SSBE’s internal data handling practices.</p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Cookies & Tracking</h2>
                        <p className="mb-4">The Website does not use cookies for marketing, advertising, profiling, or analytics purposes.</p>
                        <p className="mb-4">Any cookies that may be present are limited to essential or infrastructure-level cookies provided by the hosting or domain platform, or cookies required for basic Website functionality or security.</p>
                        <p>These cookies do not collect personally identifiable information, do not track individual user behavior, and do not require user consent under applicable laws. You may manage or disable cookies through your browser settings.</p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Third-Party Access</h2>
                        <p>SSBE does not share personal information with third parties except when required by law or regulatory authorities, or when necessary for Website hosting, security, or infrastructure support, under appropriate confidentiality and data protection obligations. SSBE does not allow third parties to use Website data for marketing, profiling, or advertising purposes.</p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Your Rights</h2>
                        <p className="mb-2">Depending on applicable laws, you may have the right to request access to personal information voluntarily shared with SSBE, request correction of inaccurate information, or request deletion of personal information, subject to legal obligations.</p>
                        <p>Such requests may be made using the contact details provided below and will be addressed within a reasonable timeframe.</p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Data Security</h2>
                        <p>SSBE implements reasonable technical and organizational safeguards to protect information against unauthorized access, misuse, or disclosure. However, no Website or electronic transmission method can be guaranteed to be completely secure.</p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Changes to This Policy</h2>
                        <p>SSBE may update this Privacy Policy periodically to reflect changes in legal requirements or Website practices. Any updates will be published on this page with a revised effective date. Continued use of the Website indicates awareness of the updated policy.</p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Contact for Privacy Queries</h2>
                        <p className="mb-4">For questions or concerns related to this Privacy Policy, please contact:</p>
                        <p className="font-semibold">SS Business Enablers Private Limited</p>
                        <p>Email: info@ssbe.co.in</p>
                        <p>Address: Neelkant Business Park, Unit No D- 210, 2nd Floor, Nathani Road, Near Vidhya Vihar Railway Station, Vidhya Vihar- West, Mumbai - 400086</p>
                    </div>

                </div>
            </section>
        </div>
    );
}
