"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import emailjs from "@emailjs/browser";
import Button from "../ui/Button";
import { Send, CheckCircle, AlertCircle } from "lucide-react";

// Form Validation Schema
const formSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Please enter a valid email address"),
    phone: z.string().min(10, "Please enter a valid phone number"),
    company: z.string().optional(),
    service: z.string().min(1, "Please select a service"),
    message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof formSchema>;

const ContactForm = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<FormData>({
        resolver: zodResolver(formSchema),
    });

    const onSubmit = async (data: FormData) => {
        setIsSubmitting(true);
        setSubmitStatus("idle");

        try {
            // Configuration for EmailJS from environment variables
            const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!;
            const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!;
            const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!;

            if (!serviceId || !templateId || !publicKey) {
                // Fallback for demo if env vars are missing - Log to console
                console.log("EmailJS Params missing, simulating success:", data);
                await new Promise((resolve) => setTimeout(resolve, 1500));
                // throw new Error("EmailJS not configured"); // Uncomment to enforce check
            } else {
                await emailjs.send(serviceId, templateId, data as Record<string, unknown>, publicKey);
            }

            setSubmitStatus("success");
            reset();
        } catch (error) {
            console.error("EmailJS Error:", error);
            setSubmitStatus("error");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
            <h3 className="text-2xl font-bold mb-6 text-gray-900">Send us a Message</h3>

            {submitStatus === "success" && (
                <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-lg flex items-center gap-2">
                    <CheckCircle size={20} />
                    <span>Message sent successfully! We will get back to you soon.</span>
                </div>
            )}

            {submitStatus === "error" && (
                <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-lg flex items-center gap-2">
                    <AlertCircle size={20} />
                    <span>Something went wrong. Please try again later.</span>
                </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                        <input
                            {...register("name")}
                            className={`w-full px-4 py-3 rounded-lg border ${errors.name ? "border-red-500 ring-red-500" : "border-gray-300 focus:border-primary focus:ring-primary"} focus:ring-2 focus:outline-none transition-all`}
                            placeholder="John Doe"
                        />
                        {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>}
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                        <input
                            {...register("email")}
                            className={`w-full px-4 py-3 rounded-lg border ${errors.email ? "border-red-500 ring-red-500" : "border-gray-300 focus:border-primary focus:ring-primary"} focus:ring-2 focus:outline-none transition-all`}
                            placeholder="john@example.com"
                        />
                        {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {/* Phone */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                        <input
                            {...register("phone")}
                            className={`w-full px-4 py-3 rounded-lg border ${errors.phone ? "border-red-500 ring-red-500" : "border-gray-300 focus:border-primary focus:ring-primary"} focus:ring-2 focus:outline-none transition-all`}
                            placeholder="+91 98765 43210"
                        />
                        {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone.message}</p>}
                    </div>

                    {/* Company */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Company Name (Optional)</label>
                        <input
                            {...register("company")}
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                            placeholder="Your Company Ltd"
                        />
                    </div>
                </div>

                {/* Service */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Service Interested In *</label>
                    <select
                        {...register("service")}
                        className={`w-full px-4 py-3 rounded-lg border ${errors.service ? "border-red-500 ring-red-500" : "border-gray-300 focus:border-primary focus:ring-primary"} focus:ring-2 focus:outline-none transition-all bg-white`}
                    >
                        <option value="">Select a Service</option>
                        <option value="Document Scanning">Document Scanning</option>
                        <option value="DMS Solutions">DMS Solutions</option>
                        <option value="Health Claims">Health Claims Processing</option>
                        <option value="Data Processing">Data Processing</option>
                        <option value="Manpower">Manpower Solutions</option>
                        <option value="Government">Government Solutions</option>
                        <option value="Other">Other</option>
                    </select>
                    {errors.service && <p className="mt-1 text-sm text-red-500">{errors.service.message}</p>}
                </div>

                {/* Message */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Message *</label>
                    <textarea
                        {...register("message")}
                        rows={5}
                        className={`w-full px-4 py-3 rounded-lg border ${errors.message ? "border-red-500 ring-red-500" : "border-gray-300 focus:border-primary focus:ring-primary"} focus:ring-2 focus:outline-none transition-all resize-none`}
                        placeholder="Tell us about your requirements..."
                    />
                    {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message.message}</p>}
                </div>

                <Button
                    type="submit"
                    fullWidth
                    isLoading={isSubmitting}
                    rightIcon={!isSubmitting && <Send size={18} />}
                    disabled={isSubmitting}
                >
                    {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
            </form>
        </div>
    );
};

export default ContactForm;
