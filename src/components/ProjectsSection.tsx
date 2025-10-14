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
    title: "Moodle Customization",
    category: "Web & Education",
    description:
      "Customized Moodle LMS for university use, adding new modules, user roles, and improved UI/UX for students and instructors.",
    tech: ["PHP", "Moodle", "JavaScript", "MySQL", "CSS"],
    icon: <Code className="h-8 w-8" />,
    color: "neural-primary",
    features: [
      "Custom modules",
      "Role-based access",
      "Enhanced UI/UX",
      "Course management",
      "Student analytics",
    ],
    media: [],
  },
  {
    title: "Clinic Management System",
    category: "Mobile & Web",
    description:
      "A complete clinic management solution with both web and mobile apps. Features include patient records, appointment scheduling, billing, and notifications.",
    tech: ["Flutter", "ReactJS", "Express.js", "MongoDB", "Node.js"],
    icon: <Shield className="h-8 w-8" />,
    color: "neural-secondary",
    features: [
      "Patient record management",
      "Appointment scheduling",
      "Billing system",
      "Push notifications",
      "Admin dashboard",
    ],
    media: [],
  },
  {
    title: "Ecommerce Platform",
    category: "Mobile & Web",
    description:
      "A full-featured ecommerce solution built with Flutter for mobile and Express for backend, integrated with Telebirr for secure payments. Includes product catalog, cart, order management, and real-time notifications.",
    tech: ["Flutter", "Express.js", "MongoDB", "Node.js", "Telebirr API"],
    icon: <ShoppingCart className="h-8 w-8" />,
    color: "neural-secondary",
    features: [
      "Mobile-first design",
      "Telebirr payment integration",
      "Order tracking",
      "Admin dashboard",
      "Push notifications",
    ],
    media: [
      { type: "image", src: "/projects/ecommerce.jpg" },
      { type: "image", src: "/projects/ecommerce2.jpg" },
    ] as ProjectMedia[],
  },
  {
    title: "Mini Git",
    category: "Dev Tools",
    description:
      "A simplified version control system inspired by Git, built for learning and experimentation. Supports basic commit, branch, and merge operations.",
    tech: ["Python", "CLI", "File System"],
    icon: <Github className="h-8 w-8" />,
    color: "neural-tertiary",
    features: [
      "Commit and branch management",
      "Simple merge operations",
      "CLI interface",
      "Educational purpose",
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
            Here are some projects I've built and contributed to as a software
            engineering student. I love working with React, Next.js, Express,
            MongoDB, Python, and Flutter.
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
