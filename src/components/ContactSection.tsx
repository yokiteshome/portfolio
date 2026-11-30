import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Mail,
  MapPin,
  Phone,
  Send,
  Github,
  Linkedin,
  Twitter,
} from "lucide-react";

const contactInfo = [
  {
    icon: <Mail className="h-6 w-6" />,
    label: "Email",
    value: "yordanosteshomegudetab@gmail.com",
    href: "mailto:yordanosteshomegudetab@gmail.com",
    color: "neural-primary",
  },
  {
    icon: <Phone className="h-6 w-6" />,
    label: "Phone",
    value: "+251 984 850 881",
    href: "tel:+251984850881",
    color: "neural-secondary",
  },
  {
    icon: <MapPin className="h-6 w-6" />,
    label: "Location",
    value: "Addis Ababa, Ethiopia",
    color: "neural-tertiary",
  },
];

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/yokiteshome",
    icon: <Github className="h-6 w-6" />,
    color: "neural-primary",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/yordanosteshomeg/",
    icon: <Linkedin className="h-6 w-6" />,
    color: "neural-secondary",
  },
  // Add other social links if desired
];

const ContactSection = () => {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold cyber-title mb-6">
            Contact Me
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            I'm Yordanos Teshome Gudeta, a 4th-year Software Engineering student
            at Addis Ababa University (5-Kilo Campus, Expected 2027). Available
            for a 13–17 week full-time Summer 2027 internship, backend &amp;
            full-stack roles, or technical collaborations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="p-8 bg-card/50 backdrop-blur-sm border-neural-primary/30">
              <h3 className="text-2xl font-bold cyber-title mb-6">
                Send a Message
              </h3>

              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label
                      htmlFor="name"
                      className="text-neural-primary font-mono"
                    >
                      Name
                    </Label>
                    <Input
                      id="name"
                      placeholder="Your name"
                      className="bg-muted/30 border-neural-primary/30 focus:border-neural-primary transition-colors duration-300"
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor="email"
                      className="text-neural-secondary font-mono"
                    >
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@example.com"
                      className="bg-muted/30 border-neural-secondary/30 focus:border-neural-secondary transition-colors duration-300"
                    />
                  </div>
                </div>

                <div>
                  <Label
                    htmlFor="subject"
                    className="text-neural-tertiary font-mono"
                  >
                    Subject
                  </Label>
                  <Input
                    id="subject"
                    placeholder="Project discussion, collaboration opportunity..."
                    className="bg-muted/30 border-neural-tertiary/30 focus:border-neural-tertiary transition-colors duration-300"
                  />
                </div>

                <div>
                  <Label
                    htmlFor="message"
                    className="text-neural-primary font-mono"
                  >
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="Tell me about your project or idea..."
                    rows={6}
                    className="bg-muted/30 border-neural-primary/30 focus:border-neural-primary transition-colors duration-300 resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full neural-glow hover:scale-105 transition-all duration-300"
                >
                  <Send className="mr-2 h-5 w-5" />
                  Send Message
                </Button>
              </form>
            </Card>
          </motion.div>

          {/* Contact Info & Social Links */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Contact Information */}
            <Card className="p-8 bg-card/50 backdrop-blur-sm border-neural-secondary/30">
              <h3 className="text-2xl font-bold cyber-title mb-6">
                Get in Touch
              </h3>

              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-4 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors duration-200"
                  >
                    <div
                      className={`p-3 rounded-lg bg-${info.color}/20 text-${info.color}`}
                    >
                      {info.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">
                        {info.label}
                      </h4>
                      {info.href ? (
                        <a
                          className="text-muted-foreground font-mono underline underline-offset-4 hover:text-foreground"
                          href={info.href}
                          target={info.label === "Email" ? undefined : "_self"}
                          rel={info.label === "Email" ? undefined : undefined}
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-muted-foreground font-mono">
                          {info.value}
                        </p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>

            {/* Social Links */}
            <Card className="p-8 bg-card/50 backdrop-blur-sm border-neural-tertiary/30">
              <h3 className="text-2xl font-bold cyber-title mb-6">
                Follow My Journey
              </h3>

              <div className="grid grid-cols-1 gap-4">
                {socialLinks.map((social, index) => (
                  <motion.div
                    key={social.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Button
                      asChild
                      variant="outline"
                      size="lg"
                      className={`w-full justify-start border-${social.color}/30 hover:border-${social.color} hover:bg-${social.color}/10 transition-all duration-300 hover:scale-105`}
                    >
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <div className={`text-${social.color}`}>
                          {social.icon}
                        </div>
                        <span className="ml-3">{social.label}</span>
                      </a>
                    </Button>
                  </motion.div>
                ))}
              </div>
            </Card>

            {/* Quick Stats */}
            <Card className="p-8 bg-neural-gradient/10 border-neural-primary/30">
              <h3 className="text-xl font-bold cyber-title mb-4">
                Quick Stats
              </h3>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-neural-primary">
                    3+
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Years Experience
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-neural-secondary">
                    4th Year
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Sem 1 · Expected 2027
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-neural-tertiary">
                    Summer 2027
                  </div>
                  <div className="text-sm text-muted-foreground">
                    13–17 Wk Internship
                  </div>
                </div>
                <div>
                  <div className="text-lg md:text-xl font-bold text-neural-primary leading-tight">
                    English, Amharic &amp; Oromifa
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">
                    Professional Proficiency
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
