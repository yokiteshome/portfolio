import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import ParticleText from "./ParticleText";
import { useIsMobile } from "../hooks/use-mobile";
import { useTheme } from "../hooks/useTheme";
import { Github, Linkedin, Mail, Download } from "lucide-react";
import ParticlesBackground from "./ParticleBackground";

const HeroSection = () => {
  const { theme } = useTheme();
  const isMobile = useIsMobile();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  // Customization point: Modify the text and styles below as needed
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setInView(entry.isIntersecting));
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <motion.section
      ref={sectionRef}
      initial={{ backgroundColor: "transparent" }}
      animate={{
        backgroundColor: inView
          ? theme === "dark"
            ? "transparent"
            : "#f1f5f9"
          : "transparent",
      }}
      transition={{ duration: 0.6 }}
      className="relative min-h-screen flex items-center justify-center py-16 px-4"
    >
      {/* This is the cool particle background */}
      <ParticlesBackground />

      <div className="relative z-20 w-full py-16 max-w-6xl mx-auto">
        <div className="flex flex-col-reverse md:flex-row items-center md:items-start gap-8 md:gap-16 px-4">
          {/* Text column */}
          <div className="w-full md:w-2/3 text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="mb-6">
                <ParticleText
                  text="Yordanos"
                  textSize={isMobile ? 30 : 55}
                  color={theme === "dark" ? 0xffae6e07 : 0x000000}
                />
              </div>

              <motion.div
                className="text-lg md:text-xl text-neutral-400 font-mono mb-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                4th-Year Software Engineering Student | Full-Stack, Backend,
                DevOps &amp; AI/ML
              </motion.div>

              <motion.p
                className="text-lg text-muted-foreground max-w-2xl mx-auto md:mx-0 mb-6 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.8 }}
              >
                Hi, I'm Yordanos Teshome Gudeta, a 4th-year (1st semester)
                Software Engineering student at Addis Ababa University (5-Kilo
                Campus, Expected 2027). I work as a Backend-Focused Full-Stack
                Developer at INSA and System Engineer at ECySA, building
                scalable web &amp; mobile apps, cloud-native infrastructure,
                secure systems, and LLM-powered applications.
              </motion.p>

              <motion.div
                className="flex flex-wrap justify-center md:justify-start gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.8 }}
              >
                <Button
                  asChild
                  variant="default"
                  size="lg"
                  className="neural-glow hover:scale-105 transition-all duration-300"
                >
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=yordanosteshomegudetab@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Get in touch
                  </a>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="particle-glow hover:scale-105 transition-all duration-300 border-neural-primary text-neural-primary hover:bg-neural-primary hover:text-background"
                >
                  <a href="./cv.pdf" download="Yordanos_Teshome_Resume.pdf">
                    <Download className="mr-2 h-5 w-5" />
                    Download CV
                  </a>
                </Button>

                <div className="flex gap-2">
                  <a
                    href="https://github.com/yokiteshome"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      variant="ghost"
                      size="lg"
                      className="hover:scale-110 transition-all duration-300 hover:text-neural-primary"
                    >
                      <Github className="h-6 w-6" />
                    </Button>
                  </a>

                  <a
                    href="https://www.linkedin.com/in/yordanosteshomeg/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      variant="ghost"
                      size="lg"
                      className="hover:scale-110 transition-all duration-300 hover:text-neural-secondary"
                    >
                      <Linkedin className="h-6 w-6" />
                    </Button>
                  </a>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              className="mt-10 md:mt-24"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
            >
              <div className="flex flex-col items-center md:items-start">
                <span className="text-neutral-600 font-mono text-sm mb-2">
                  Scroll to explore
                </span>
                <div className="w-6 h-10 border-2 border-neutral-600 rounded-full flex justify-center">
                  <motion.div
                    className="w-1 h-3 bg-neutral-600 rounded-full mt-2"
                    animate={{ y: [0, 12, 0] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Image column */}
          <div className="w-full md:w-1/3 flex justify-center md:justify-end">
            <div className="relative">
              {/* Gradient ring + frame */}
              <div className="rounded-full p-2 md:p-3 bg-gradient-to-br from-teal-400/20 via-cyan-300/10 to-sky-400/10">
                <div className="rounded-full overflow-hidden bg-background/10 w-44 h-44 md:w-64 md:h-64 lg:w-[20rem] lg:h-[20rem] shadow-2xl transform transition-transform duration-500 hover:scale-105">
                  <img
                    src="./me..jpg"
                    alt="Yordanos Teshome Gudeta"
                    className="w-full h-full object-cover block"
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Subtle outer ring for depth */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="rounded-full w-60 h-60 md:w-72 md:h-72 lg:w-[24rem] lg:h-[24rem] border border-white/5 opacity-60" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default HeroSection;
