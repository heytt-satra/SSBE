import { MapPin, Phone, Mail, Clock } from "lucide-react";

const ContactInfo = () => {
    const details = [
        {
            icon: MapPin,
            title: "Our Location",
            content: "Head Office: Neelkant Business Park, Unit No D- 210, 2nd Floor, Nathani Road, Near Vidhya Vihar Railway Station, Vidhya Vihar- West, Mumbai - 400086\n\nBranches: Hyderabad / Kolhapur / Kolkata",
        },
        {
            icon: Phone,
            title: "Phone Number",
            content: "+91 9820387065\n+91 9059645760",
        },
        {
            icon: Mail,
            title: "Email Address",
            content: "info@ssbe.co.in",
        },
        {
            icon: Clock,
            title: "Working Hours",
            content: "Monday - Saturday: 9:00 AM - 7:00 PM\nSunday: Closed",
        },
    ];

    return (
        <div className="space-y-8">
            {/* Cards Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
                {details.map((item) => (
                    <div key={item.title} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:border-primary/20 transition-all">
                        <div className="bg-primary/5 w-12 h-12 rounded-lg flex items-center justify-center text-primary mb-4">
                            <item.icon size={24} />
                        </div>
                        <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                        <p className="text-gray-600 whitespace-pre-line text-sm leading-relaxed">
                            {item.content}
                        </p>
                    </div>
                ))}
            </div>

            {/* Map Section */}
            <div className="bg-gray-200 rounded-2xl overflow-hidden h-[300px] w-full relative shadow-inner">
                {/* Placeholder for Google Maps Embed */}
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d120638.199659357!2d72.834015!3d19.075983!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Office Location Map"
                    className="absolute inset-0 grayscale hover:grayscale-0 transition-all duration-500"
                />
            </div>
        </div>
    );
};

export default ContactInfo;
