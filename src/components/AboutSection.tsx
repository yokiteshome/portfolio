"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef, useEffect, ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Sparkles,
  Shield,
  GraduationCap,
  Code,
  BrainCircuit,
  CloudCog,
  ShieldCheck,
} from "lucide-react";

// --- DATA (no changes) ---
const timelineData = [
  {
    year: "2023/24",
    title: "Started Software Engineering",
    organization: "Addis Ababa University – 5-Kilo Campus",
    description:
      "Began my B.Sc. in Software Engineering (Expected 2027) and started building web and cross-platform mobile applications, backend APIs, and databases through freelance and private projects.",
    color: "neural-primary",
    icon: GraduationCap,
  },
  {
    year: "2025–Present",
    title: "Backend-Focused Full-Stack Developer",
    organization: "Information Network Security Administration (INSA)",
    description:
      "Develop backend services and REST APIs with emphasis on correctness, scalability, maintainability, and security across Node.js, Express.js, MongoDB, Docker, Kubernetes, Git, and Redis.",
    color: "neural-secondary",
    icon: Code,
  },
  {
    year: "2025–Now",
    title: "System Engineer & Technical Leadership",
    organization: "Ethiopian Cybersecurity Association (ECySA)",
    description:
      "Work on secure systems, integrations, infrastructure, vulnerability mitigation, and secure coding while coordinating technical work, supporting team members, and contributing to project execution.",
    color: "neural-tertiary",
    icon: Shield,
  },
  {
    year: "Aug–Sep 2026",
    title: "Advanced Technical Training",
    organization: "Huawei, Red Hat, OpenStack & VMware",
    description:
      "Completed Huawei in-person training in E2E DevOps, Kubernetes deployment & O&M, DeepSeek, LLM fine-tuning, and end-to-end LLM app development, plus Linux, OpenStack cloud, and VMware virtualization.",
    color: "neural-primary",
    icon: CloudCog,
  },
  {
    year: "4th Year · Sem 1",
    title: "Software Engineering & Summer 2027 Ready",
    organization: "Addis Ababa University – 5-Kilo Campus",
    description:
      "Currently a 4th-year, 1st-semester Software Engineering student focusing on AI/ML, Cybersecurity, Software Architecture, and scalable systems—available for a 13–17 week full-time Summer 2027 internship. Professional proficiency in English, Amharic, and Oromifa.",
    color: "neural-secondary",
    icon: BrainCircuit,
  },
];

const focusAreas = [
  {
    icon: Code,
    title: "Full-Stack & Backend Systems",
    description:
      "Building scalable web and cross-platform mobile apps, REST APIs, and RBAC architectures using Node.js, Express.js, NestJS, React, Next.js, Flutter, and MongoDB.",
    color: "var(--color-neural-primary)",
  },
  {
    icon: BrainCircuit,
    title: "Cloud, DevOps & AI/ML",
    description:
      "Deploying containerized infrastructure with Docker, Kubernetes, Redis, and Linux while building end-to-end LLM applications and fine-tuned models (DeepSeek).",
    color: "var(--color-neural-tertiary)",
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity & CS Fundamentals",
    description:
      "Applying secure coding, network security, and vulnerability mitigation in production systems, grounded in Data Structures, Algorithms, OOP, and Software Architecture.",
    color: "var(--color-neural-secondary)",
  },
];

// --- NEW REFACTORED COMPONENT FOR TIMELINE ITEMS ---
interface TimelineItemProps {
  item: (typeof timelineData)[0];
  isLeft: boolean;
}

const TimelineItem = ({ item, isLeft }: TimelineItemProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"], // Animate as it enters and settles in the center
    // Tweak offset for different trigger points, e.g., ["start end", "end end"]
  });

  const IconComponent = item.icon;

  // Map scroll progress to different animations
  const scale = useTransform(scrollYProgress, [0, 0.8], [0.8, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [0, 1]);
  const x = useTransform(scrollYProgress, [0, 1], [isLeft ? -150 : 150, 0]);

  return (
    <motion.div
      ref={ref}
      style={{ scale, opacity, x }}
      className={`relative mb-20 group w-full md:w-1/2 ${
        isLeft ? "md:pr-8" : "md:pl-8 md:ml-auto"
      }`}
    >
      <Card className="p-6 bg-card-dark/50 backdrop-blur-sm border-neural-primary/20 shadow-lg hover:shadow-2xl hover:border-neural-primary/40 transition-all duration-300">
        <div className="flex items-center gap-4 mb-4">
          <Badge
            variant="outline"
            className={`border-${item.color} text-${item.color} bg-${item.color}/10`}
          >
            {item.year}
          </Badge>
          <h3 className="text-xl font-bold text-foreground-light">
            {item.title}
          </h3>
        </div>
        <h4 className={`text-${item.color} font-mono text-lg mb-3`}>
          {item.organization}
        </h4>
        <p className="text-muted-foreground leading-relaxed">
          {item.description}
        </p>
      </Card>
      <div
        className={`timeline-icon-wrapper absolute top-1/2 transform -translate-y-1/2 w-10 h-10 rounded-full border-4 border-background-dark bg-background-dark flex items-center justify-center ${
          isLeft ? "right-0 md:-right-5" : "left-0 md:-left-5"
        } z-10`}
        style={
          {
            "--glow-color": `var(--color-${item.color})`,
          } as React.CSSProperties
        }
      >
        <IconComponent className={`text-${item.color}`} size={20} />
      </div>
    </motion.div>
  );
};

const AboutSection = () => {
  // Further customization can be done here
  const timelineContainerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: timelineScrollProgress } = useScroll({
    target: timelineContainerRef,
    offset: ["start center", "end end"], // Bar draws from center of screen to the end
  });
  const timelineBarScaleY = useTransform(
    timelineScrollProgress,
    [0, 1],
    [0, 1]
  );

  const focusGridRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: focusGridScrollProgress } = useScroll({
    target: focusGridRef,
    offset: ["start end", "center center"],
  });

  const cardOpacity = useTransform(focusGridScrollProgress, [0, 0.5], [0, 1]);
  const cardScale = useTransform(focusGridScrollProgress, [0, 0.8], [0.9, 1]);

  // --- Logic for cursor spotlight (no changes) ---
  const mouseX = useSpring(0, { stiffness: 500, damping: 100 });
  const mouseY = useSpring(0, { stiffness: 500, damping: 100 });
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);
  const mouseXFormatted = useTransform(mouseX, (val) => `${val}px`);
  const mouseYFormatted = useTransform(mouseY, (val) => `${val}px`);

  return (
    <section className="relative py-20 px-4 bg-background-dark text-foreground-light overflow-hidden">
      <motion.div
        className="pointer-events-none fixed inset-0 z-30 transition duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mouseXFormatted.get()} ${mouseYFormatted.get()}, rgba(45, 212, 191, 0.15), transparent 80%)`,
        }}
      />

      <style>{`
            /* CSS remains the same as previous version */
            @keyframes glow { 0%, 100% { opacity: 0.5; } 50% { opacity: 1; } }
            .animate-glow { animation: glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
            :root {
              --color-neural-primary: #4ADE80;
              --color-neural-secondary: #FBBF24;
              --color-neural-tertiary: #60A5FA;
            }
            @keyframes pulse-glow {
              0%, 100% { box-shadow: 0 0 15px 3px var(--glow-color); opacity: 1; }
              50% { box-shadow: 0 0 25px 8px var(--glow-color); opacity: 0.7; }
            }
            .timeline-icon-wrapper { animation: pulse-glow 4s infinite ease-in-out; }
            .focus-card-wrapper { position: relative; background: hsl(var(--card)); border-radius: calc(var(--radius) - 2px); }
            .focus-card-wrapper::before {
                content: ""; position: absolute; inset: -1px; border-radius: var(--radius);
                background: conic-gradient(from var(--angle), var(--color-neural-tertiary), var(--color-neural-primary), var(--color-neural-secondary), var(--color-neural-primary), var(--color-neural-tertiary));
                opacity: 0; transition: opacity 0.3s ease-in-out; animation: spin 5s linear infinite paused; z-index: -1;
            }
            .focus-card-wrapper:hover::before { opacity: 1; animation-play-state: running; }
            @property --angle { syntax: "<angle>"; initial-value: 0deg; inherits: false; }
            @keyframes spin { to { --angle: 360deg; } }
        `}</style>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="relative inline-block">Journey</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From starting Software Engineering at Addis Ababa University to
            building secure, scalable systems at INSA and ECySA, my path is
            driven by engineering rigor, curiosity, and impact.
          </p>
        </motion.div>

        <div ref={timelineContainerRef} className="relative">
          <motion.div
            style={{ scaleY: timelineBarScaleY }}
            className="absolute left-1/2 transform -translate-x-1/2 w-1 md:w-2 origin-top bg-gradient-to-b from-transparent via-neural-primary to-transparent animate-glow"
          />
          {timelineData.map((item, index) => (
            <TimelineItem
              key={item.year}
              item={item}
              isLeft={index % 2 === 0}
            />
          ))}
        </div>

        <div className="mt-20 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Current Focus</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-12">
            I'm currently channeling my expertise into three core areas,
            crafting solutions that bridge cutting-edge technology with
            real-world impact.
          </p>

          <motion.div
            ref={focusGridRef}
            style={{ scale: cardScale, opacity: cardOpacity }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {focusAreas.map((area) => {
              const Icon = area.icon;
              return (
                <div key={area.title}>
                  <div
                    className="focus-card-wrapper h-full"
                    style={
                      { "--focus-color": area.color } as React.CSSProperties
                    }
                  >
                    <Card className="relative h-full p-8 bg-card-dark/90 backdrop-blur-md group transition-all duration-300 overflow-hidden">
                      <div
                        className="relative z-10 flex flex-col items-center text-center"
                        style={{ transform: "translateZ(20px)" }}
                      >
                        <div
                          className="mb-6 bg-card-dark p-4 rounded-full border border-neutral-700 transition-colors duration-300"
                          style={{
                            boxShadow: "0 0 20px -5px var(--focus-color)",
                          }}
                        >
                          <Icon
                            className="w-10 h-10 transition-colors duration-300"
                            style={{ color: area.color }}
                          />
                        </div>
                        <h3 className="text-2xl font-bold mb-3 text-foreground-light">
                          {area.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {area.description}
                        </p>
                      </div>
                    </Card>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
