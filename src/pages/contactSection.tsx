"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, Linkedin, MapPin, Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";

const ContactSection = ({ id = "contact" }: { id?: string }) => {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formState.name.trim()) newErrors.name = "Name is required.";
    if (!formState.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) {
      newErrors.email = "Enter a valid email address.";
    }
    if (!formState.message.trim()) newErrors.message = "Message is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      await new Promise((res) => setTimeout(res, 1500));
      setFormState({ name: "", email: "", subject: "", message: "" });
      setSubmitStatus("success");
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id={id}
      className="py-24 bg-green-50"
    >
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-10 h-px bg-green-800" />
            <span className="text-sm font-medium tracking-wider uppercase text-green-800">
              Contact
            </span>
            <div className="w-10 h-px bg-green-800" />
          </div>
          <h2 className="text-4xl font-bold mb-4 text-neutral-800">
            Get in <span className="text-green-800">Touch</span>
          </h2>
          <p className="text-lg max-w-3xl mx-auto text-neutral-700">
            Have a project in mind or just want to say hello? Fill out the form or reach out via the info below.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="bg-white shadow-md rounded-xl transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-6 space-y-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {[
                    { id: "name", label: "Name", type: "text", placeholder: "Your name" },
                    { id: "email", label: "Email", type: "email", placeholder: "you@example.com" },
                    { id: "subject", label: "Subject (Optional)", type: "text", placeholder: "Reason for contacting" },
                  ].map(({ id, label, type, placeholder }) => (
                    <div key={id} className="space-y-2">
                      <Label htmlFor={id} className="text-green-900">{label}</Label>
                      <Input
                        id={id}
                        name={id}
                        type={type}
                        placeholder={placeholder}
                        value={(formState as any)[id]}
                        onChange={handleChange}
                        className={`${errors[id] ? "border-destructive" : ""}`}
                      />
                      {errors[id] && <p className="text-sm text-red-600">{errors[id]}</p>}
                    </div>
                  ))}

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-green-900">Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Type your message..."
                      rows={5}
                      value={formState.message}
                      onChange={handleChange}
                      className={`${errors.message ? "border-destructive" : ""}`}
                    />
                    {errors.message && <p className="text-sm text-red-600">{errors.message}</p>}
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-green-800 text-white hover:bg-green-700"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Send Message
                      </>
                    )}
                  </Button>

                  {submitStatus === "success" && (
                    <Alert className="bg-green-100 text-green-800 border-green-200">
                      <AlertDescription>
                        Your message has been sent successfully!
                      </AlertDescription>
                    </Alert>
                  )}

                  {submitStatus === "error" && (
                    <Alert className="bg-red-100 text-red-700 border-red-200">
                      <AlertDescription>
                        Failed to send message. Try again later.
                      </AlertDescription>
                    </Alert>
                  )}
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Info and Map */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <Card className="bg-white shadow-md rounded-xl">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4 text-green-900">
                  Contact Information
                </h3>
                <div className="space-y-4 text-neutral-700">
                  <ContactInfo icon={Mail} label="Email" value="chrstneclps@gmail.com" href="mailto:chrstneclps@gmail.com" />
                  <ContactInfo icon={Linkedin} label="LinkedIn" value="https://www.linkedin.com/in/christian-villaruz-eclipse-472352360/" href="https://www.linkedin.com/in/christian-villaruz-eclipse-472352360/" external />
                  <ContactInfo icon={MapPin} label="Location" value="Quezon City, Metro Manila" />
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden h-[400px] rounded-xl shadow-md">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3854.9482559628896!2d121.03991221533702!3d14.654579389753513!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397b01a6ecbc1ad%3A0xfa25183d7a252a6c!2sDonvic%20Aluminum%20Glass!5e0!3m2!1sen!2sph!4v1694035352021!5m2!1sen!2sph"
                width="100%"
                height="100%"
                allowFullScreen
                loading="lazy"
                style={{ border: 0 }}
              />
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ContactInfo = ({
  icon: Icon,
  label,
  value,
  href,
  external,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}) => (
  <div className="flex items-start gap-3">
    <Icon className="h-5 w-5 text-green-800 mt-1" />
    <div>
      <p className="font-semibold text-green-900">{label}</p>
      {href ? (
        <a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className="text-green-700 hover:underline"
        >
          {value}
        </a>
      ) : (
        <p className="text-neutral-600">{value}</p>
      )}
    </div>
  </div>
);

export default ContactSection;
