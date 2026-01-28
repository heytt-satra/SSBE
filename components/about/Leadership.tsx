import SectionHeading from "../ui/SectionHeading";
import Card from "../ui/Card";
import ScrollReveal from "../shared/ScrollReveal";

const Leadership = () => {
    const team = [
        {
            name: "Rajesh Kumar",
            role: "CEO & Founder",
            bio: "Over 20 years of experience in document management and BPO services. Visionary leader focused on innovation.",
            initials: "RK"
        },
        {
            name: "Priya Sharma",
            role: "Operations Director",
            bio: "Expert in optimizing operational workflows and ensuring delivery excellence. Leads a team of 500+ professionals.",
            initials: "PS"
        },
        {
            name: "Amit Patel",
            role: "CTO",
            bio: "Tech enthusiast with deep expertise in OCR, AI, and secure cloud infrastructure. Architects our technical solutions.",
            initials: "AP"
        },
    ];

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <SectionHeading
                    title="Meet Our Leadership"
                    subtitle="Our Team"
                    align="center"
                    className="mb-16"
                />

                <div className="flex md:grid md:grid-cols-3 gap-6 md:gap-8 overflow-x-auto md:overflow-visible pb-8 md:pb-0 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
                    {team.map((member, index) => (
                        <ScrollReveal key={member.name} delay={index * 0.15} direction="up" className="h-full min-w-[280px] md:min-w-0 md:w-auto flex-shrink-0 snap-center">
                            <Card className="text-center group hover:border-primary/30 h-full">
                                <div className="w-32 h-32 mx-auto bg-gray-200 rounded-full mb-6 flex items-center justify-center text-3xl font-bold text-gray-500 group-hover:bg-primary group-hover:text-white transition-colors duration-300 overflow-hidden border-4 border-white shadow-md">
                                    {member.initials === "RK" ? (
                                        <img src="/images/team/ceo.png" alt={member.name} className="w-full h-full object-cover" />
                                    ) : member.initials === "PS" ? (
                                        <img src="/images/team/director.png" alt={member.name} className="w-full h-full object-cover" />
                                    ) : member.initials === "AP" ? (
                                        <img src="/images/team/cto.png" alt={member.name} className="w-full h-full object-cover" />
                                    ) : (
                                        member.initials
                                    )}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                                <span className="text-secondary font-semibold block mb-4">{member.role}</span>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    {member.bio}
                                </p>
                            </Card>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Leadership;
