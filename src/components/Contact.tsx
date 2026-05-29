import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Mail, Phone, MapPin, Linkedin, Globe } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const contactInfo = [
    { icon: Mail, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: Phone, label: "Phone", value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
    { icon: MapPin, label: "Location", value: personalInfo.location },
  ];

  const socialLinks = [
    { icon: Linkedin, href: personalInfo.linkedin, label: "LinkedIn" },
  ];

  return (
    <section id="contact" ref={sectionRef} className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-center mb-16">
            Get In <span className="text-gradient-gold">Touch</span>
          </h2>

          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="glass rounded-xl p-8 flex flex-col justify-center"
            >
              <h3 className="text-2xl font-heading font-bold mb-8 text-center md:text-left">Contact Information</h3>
              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex items-center gap-5">
                    <div className="bg-accent/10 p-4 rounded-full">
                      <item.icon className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-foreground font-medium hover:text-accent transition-colors text-lg"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-foreground font-medium text-lg">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Connect With Me */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="glass rounded-xl p-8 flex flex-col justify-center items-center text-center"
            >
              <div className="bg-accent/10 p-6 rounded-full mb-6">
                <Globe className="h-12 w-12 text-accent" />
              </div>
              <h3 className="text-2xl font-heading font-bold mb-4">Connect With Me</h3>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-accent text-accent-foreground p-4 rounded-xl hover:bg-accent/90 transition-all hover-glow shadow-lg shadow-accent/20"
                    aria-label={social.label}
                  >
                    <social.icon className="h-8 w-8" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
