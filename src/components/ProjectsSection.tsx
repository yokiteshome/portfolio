import { inView, motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Github, Code, Zap, Shield, Bot, ShoppingCart } from "lucide-react";
import MediaSlider from "./MediaSlider";
import MediaPreview from "./MediaPreview";
import { useState } from "react";
import { useTheme } from "@/hooks/useTheme";

type ProjectMedia = {
  type: string;
  src: string;
  cover?: boolean;
};

const projects = [
  {
    title: "AFLEX – Learning Management System (LMS)",
    category: "Full-Stack Development",
    description:
      "Designed and developed a comprehensive Learning Management System with Moodle-equivalent functionality, supporting course creation and management, user administration, learning activities, assessments, and student progress tracking.",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    icon: <Code className="h-8 w-8" />,
    color: "neural-primary",
    features: [
      "Course creation & management",
      "User administration & assessments",
      "Instructor & student workflows",
      "Assignment management & notifications",
      "Certificate generation & progress tracking",
    ],
    media: [
      { type: "image", src: "./projects/aflex1.png" },
      { type: "image", src: "./projects/aflex2.png" },
    ] as ProjectMedia[],
  },
  {
    title: "AI-Integrated National Healthcare Management System",
    category: "MERN, AI, REST APIs",
    description:
      "Built a multi-role healthcare platform for patients, clinics, doctors, pharmacies, ambulances, reservations, referrals, and administration; designed authentication, RBAC, database models, and AI-assisted workflows.",
    tech: ["MongoDB", "Express.js", "React", "Node.js", "AI", "REST APIs"],
    icon: <Bot className="h-8 w-8" />,
    color: "neural-secondary",
    features: [
      "Multi-role RBAC (patients, clinics, doctors, pharmacies)",
      "Ambulance, reservation & referral workflows",
      "Authentication & scalable database models",
      "AI-assisted healthcare workflows",
    ],
    media: [
      { type: "image", src: "./projects/hospital1.png" },
      { type: "image", src: "./projects/hospital2.png" },
    ] as ProjectMedia[],
  },
  {
    title: "FELGULGN – Job Matching Platform",
    category: "Flutter, Node.js, MongoDB",
    description:
      "Built a cross-platform platform connecting employers and job seekers through job discovery, applications, and hiring workflows.",
    tech: ["Flutter", "Node.js", "MongoDB", "REST APIs"],
    icon: <Zap className="h-8 w-8" />,
    color: "neural-tertiary",
    features: [
      "Cross-platform mobile experience",
      "Job discovery & search",
      "Application submission & tracking",
      "Employer hiring workflows",
    ],
    media: [],
  },
  {
    title: "UPICK.LIVE – E-commerce Platform",
    category: "Node.js, React, MongoDB",
    description:
      "Co-developed and deployed an e-commerce platform with seller registration, inventory, product management, product sharing, COD, and digital payments.",
    tech: ["Node.js", "React", "MongoDB", "REST APIs", "Digital Payments"],
    icon: <ShoppingCart className="h-8 w-8" />,
    color: "neural-secondary",
    features: [
      "Seller registration & onboarding",
      "Inventory & product management",
      "Product sharing",
      "Cash-on-delivery (COD) & digital payments",
    ],
    media: [
      { type: "image", src: "./projects/upick1.png" },
      { type: "image", src: "./projects/upick2.png" },
      { type: "video", src: "./projects/upick3.mp4" },
      { type: "image", src: "./projects/ecommerce.jpg" },
      { type: "image", src: "./projects/ecommerce2.jpg" },
    ] as ProjectMedia[],
  },
  {
    title: "INSA CyberTalent Portal",
    category: "React, Node.js, MongoDB",
    description:
      "Developed registration, authentication, RBAC, and administrative workflows for CyberTalent program management.",
    tech: ["React", "Node.js", "MongoDB", "RBAC", "REST APIs"],
    icon: <Shield className="h-8 w-8" />,
    color: "neural-primary",
    features: [
      "Candidate registration",
      "Authentication & role-based access control (RBAC)",
      "Administrative workflows",
      "CyberTalent program management",
    ],
    media: [],
  },
];

const ProjectsSection = () => {
  const { theme } = useTheme();
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewMedia, setPreviewMedia] = useState([]);
  const [previewTitle, setPreviewTitle] = useState("");
  const projectList = projects.map((project) => project.title); // Read project titles for customization

  return (
    <motion.section
      className="py-20 px-4"
      animate={{
        backgroundColor: theme == "dark" ? "#071824" : "#f1f5f9",
      }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold cyber-title mb-6 text-primary">
            My Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Selected full-stack, AI-integrated, mobile, and security-focused
            platforms I've designed and built across academic, industry, and
            freelance work.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const cardBg = theme === "dark" ? "bg-card/50" : "bg-white/80";
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card
                  className={`${cardBg} p-8 h-full tech-card backdrop-blur-sm border-${project.color}/30 hover:border-${project.color}/60 group transition-all duration-300 cursor-pointer rounded-3xl shadow-lg`}
                  onClick={() => {
                    if (project.media && project.media.length > 0) {
                      setPreviewMedia(project.media);
                      setPreviewTitle(project.title);
                      setPreviewOpen(true);
                    }
                  }}
                >
                  {project.media &&
                    project.media.length > 0 &&
                    (() => {
                      const cover = project.media.find(
                        (m) => m.cover === true && m.type === "image" && m.src
                      );
                      return cover ? (
                        <div className="w-full flex items-center justify-center mb-4">
                          <img
                            src={cover.src}
                            alt={project.title + " cover"}
                            className="w-full h-48 object-contain rounded-xl shadow-md border border-muted/40"
                          />
                        </div>
                      ) : null;
                    })()}

                  <div className="flex flex-row items-start gap-4 w-full mb-2">
                    <div
                      className={`p-3 rounded-lg text-${project.color} group-hover:scale-110 transition-transform duration-300 flex-shrink-0 mb-1`}
                    >
                      {project.icon}
                    </div>

                    <div className="w-full flex flex-col items-center gap-2">
                      <h3 className="text-2xl font-bold text-foreground leading-tight text-center">
                        {project.title}
                      </h3>
                      <Badge
                        variant="outline"
                        className={`text-${project.color} border-${project.color}/50 mb-2 mx-auto`}
                      >
                        {project.category}
                      </Badge>
                      <h3 className="text-2xl font-semibold text-primary mb-2">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground text-base mb-2">
                        {project.description}
                      </p>
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {project.description}
                  </p>

                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-foreground mb-3">
                      Key Features:
                    </h4>
                    <ul className="space-y-2">
                      {project.features.map((feature, featureIndex) => (
                        <li
                          key={featureIndex}
                          className="flex items-center gap-2 text-sm text-muted-foreground"
                        >
                          <div
                            className={`w-1.5 h-1.5 rounded-full bg-${project.color}`}
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="text-xs font-mono"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  {/* Actions removed as requested (Live Demo and Code) */}
                </Card>
              </motion.div>
            );
          })}
        </div>
        <MediaPreview
          media={previewMedia}
          title={previewTitle}
          open={previewOpen}
          onClose={() => setPreviewOpen(false)}
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <a
            href="https://github.com/yokiteshome"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              variant="outline"
              size="lg"
              className="neural-glow border-neural-primary text-neural-primary hover:bg-neural-primary hover:text-background transition-all duration-300"
            >
              <Github className="mr-2 h-5 w-5" />
              View All Projects on GitHub
            </Button>
          </a>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default ProjectsSection;
