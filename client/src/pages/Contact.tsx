import { motion } from "framer-motion";
import ContactForm from "@/components/ContactForm";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  const offices = [
    {
      city: "Delhi",
      address: "Shop No. 15, Connaught Place, New Delhi - 110001",
      phone: "+91 98765 43210",
      email: "delhi@rajshreerealty.com",
    },
    {
      city: "Dehradun",
      address: "42, Rajpur Road, Near Clock Tower, Dehradun - 248001",
      phone: "+91 98765 43211",
      email: "dehradun@rajshreerealty.com",
    },
    {
      city: "Lucknow",
      address: "Plot 8, Gomti Nagar Extension, Lucknow - 226010",
      phone: "+91 98765 43212",
      email: "lucknow@rajshreerealty.com",
    },
    {
      city: "Sultanpur",
      address: "Civil Lines, Near District Court, Sultanpur - 228001",
      phone: "+91 98765 43213",
      email: "sultanpur@rajshreerealty.com",
    },
  ];

  return (
    <div className="min-h-screen pt-16">
      <section className="bg-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Contact <span className="text-gold">Us</span>
            </h1>
            <p className="text-lg text-white/90">
              Get in touch with our team. We're here to help you find your dream home.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-3"
            >
              <div className="bg-card p-8 rounded-lg">
                <h2 className="text-2xl font-bold text-foreground mb-2">Send us a Message</h2>
                <p className="text-muted-foreground mb-6">
                  Fill out the form below and we'll get back to you within 24 hours
                </p>
                <ContactForm />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-2"
            >
              <div className="space-y-6">
                <div className="bg-card p-6 rounded-lg">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">Office Hours</h3>
                  </div>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>Monday - Saturday: 9:00 AM - 7:00 PM</p>
                    <p>Sunday: 10:00 AM - 5:00 PM</p>
                  </div>
                </div>

                <div className="bg-card p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Our Offices</h3>
                  <div className="space-y-4">
                    {offices.map((office, index) => (
                      <div key={index} className="pb-4 border-b last:border-0 last:pb-0">
                        <h4 className="font-semibold text-foreground mb-2">{office.city}</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-start gap-2 text-muted-foreground">
                            <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                            <span>{office.address}</span>
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Phone className="w-4 h-4 flex-shrink-0" />
                            <span>{office.phone}</span>
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Mail className="w-4 h-4 flex-shrink-0" />
                            <span>{office.email}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
