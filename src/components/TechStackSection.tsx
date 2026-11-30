import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Smartphone,
  Cloud,
  Brain,
  Shield,
  Settings,
  Code2,
  Database,
  Server,
  Cpu,
  Terminal,
  Globe,
  Lock,
  Network,
  Container,
  Zap,
  AppWindow,
} from "lucide-react";

const techCategories = [
  {
    title: "Languages & CS",
    color: "neural-primary",
    icon: <Code2 className="h-8 w-8" />,
    technologies: [
      {
        name: "Python",
        level: "Advanced",
        years: "3+",
        icon: <Terminal className="h-4 w-4" />,
      },
      {
        name: "JavaScript / TypeScript",
        level: "Expert",
        years: "3+",
        icon: <Code2 className="h-4 w-4" />,
      },
      {
        name: "C++ & Java",
        level: "Advanced",
        years: "2+",
        icon: <Cpu className="h-4 w-4" />,
      },
      {
        name: "SQL & DSA / OOP",
        level: "Advanced",
        years: "3+",
        icon: <Database className="h-4 w-4" />,
      },
    ],
  },
  {
    title: "Backend & APIs",
    color: "neural-secondary",
    icon: <Server className="h-8 w-8" />,
    technologies: [
      {
        name: "Node.js & Express.js",
        level: "Expert",
        years: "2+",
        icon: <Server className="h-4 w-4" />,
      },
      {
        name: "NestJS",
        level: "Advanced",
        years: "1+",
        icon: <Zap className="h-4 w-4" />,
      },
      {
        name: "MongoDB",
        level: "Expert",
        years: "2+",
        icon: <Database className="h-4 w-4" />,
      },
      {
        name: "REST APIs & Auth / RBAC",
        level: "Expert",
        years: "2+",
        icon: <Globe className="h-4 w-4" />,
      },
    ],
  },
  {
    title: "Web & Mobile",
    color: "neural-tertiary",
    icon: <Smartphone className="h-8 w-8" />,
    technologies: [
      {
        name: "React & Next.js",
        level: "Expert",
        years: "2+",
        icon: <AppWindow className="h-4 w-4" />,
      },
      {
        name: "Flutter",
        level: "Advanced",
        years: "2+",
        icon: <Smartphone className="h-4 w-4" />,
      },
      {
        name: "HTML / CSS / JS",
        level: "Expert",
        years: "3+",
        icon: <Code2 className="h-4 w-4" />,
      },
    ],
  },
  {
    title: "Infrastructure & Cloud",
    color: "neural-primary",
    icon: <Cloud className="h-8 w-8" />,
    technologies: [
      {
        name: "Docker & Kubernetes",
        level: "Advanced",
        years: "1+",
        icon: <Container className="h-4 w-4" />,
      },
      {
        name: "Redis",
        level: "Intermediate",
        years: "1+",
        icon: <Database className="h-4 w-4" />,
      },
      {
        name: "Git & GitHub",
        level: "Expert",
        years: "3+",
        icon: <Code2 className="h-4 w-4" />,
      },
      {
        name: "Linux / Unix",
        level: "Advanced",
        years: "2+",
        icon: <Terminal className="h-4 w-4" />,
      },
    ],
  },
  {
    title: "AI / ML",
    color: "neural-secondary",
    icon: <Brain className="h-8 w-8" />,
    technologies: [
      {
        name: "LLM Applications",
        level: "Advanced",
        years: "1+",
        icon: <Brain className="h-4 w-4" />,
      },
      {
        name: "LLM Fine-Tuning",
        level: "Intermediate",
        years: "1+",
        icon: <Cpu className="h-4 w-4" />,
      },
      {
        name: "DeepSeek & Generative AI",
        level: "Intermediate",
        years: "1+",
        icon: <Zap className="h-4 w-4" />,
      },
    ],
  },
  {
    title: "Security",
    color: "neural-tertiary",
    icon: <Shield className="h-8 w-8" />,
    technologies: [
      {
        name: "Secure Coding",
        level: "Advanced",
        years: "1+",
        icon: <Lock className="h-4 w-4" />,
      },
      {
        name: "Network Security",
        level: "Intermediate",
        years: "1+",
        icon: <Network className="h-4 w-4" />,
      },
      {
        name: "Vulnerability Mitigation",
        level: "Advanced",
        years: "1+",
        icon: <Shield className="h-4 w-4" />,
      },
    ],
  },
];

const getLevelColor = (level: string) => {
  switch (level) {
    case "Expert":
      return "neural-tertiary";
    case "Advanced":
      return "neural-primary";
    case "Intermediate":
      return "neural-secondary";
    default:
      return "muted";
  }
};

const TechStackSection = () => {
  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold cyber-title mb-6">
            Tech Arsenal
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Languages, frameworks, cloud infrastructure, AI/ML tools, and
            security practices I use to build production-grade backend, web,
            and mobile systems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {techCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
            >
              <Card
                className={`p-6 h-full tech-card bg-card/50 backdrop-blur-sm border-${category.color}/30 hover:border-${category.color}/60 transition-all duration-300`}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className={`p-3 rounded-lg bg-${category.color}/20 text-${category.color} group-hover:scale-110 transition-transform duration-300`}
                  >
                    {category.icon}
                  </div>
                  <h3 className={`text-xl font-bold text-${category.color}`}>
                    {category.title}
                  </h3>
                </div>

                <div className="space-y-3">
                  {category.technologies.map((tech, techIndex) => (
                    <motion.div
                      key={tech.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.5,
                        delay: categoryIndex * 0.1 + techIndex * 0.05,
                      }}
                      viewport={{ once: true }}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors duration-200"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`p-2 rounded bg-${getLevelColor(
                            tech.level
                          )}/20 text-${getLevelColor(tech.level)}`}
                        >
                          {tech.icon}
                        </div>
                        <div>
                          <span className="font-mono text-foreground">
                            {tech.name}
                          </span>
                          <span className="text-sm text-muted-foreground ml-2">
                            ({tech.years})
                          </span>
                        </div>
                      </div>
                      <Badge
                        variant="outline"
                        className={`text-${getLevelColor(
                          tech.level
                        )} border-${getLevelColor(
                          tech.level
                        )}/50 bg-${getLevelColor(tech.level)}/10`}
                      >
                        {tech.level}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <Card className="p-8 bg-neural-gradient/10 border-neural-primary/30 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold cyber-title mb-4">
              Always Learning
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Backed by technical training from Huawei (E2E DevOps, Kubernetes
              O&amp;M, DeepSeek, LLM fine-tuning), Red Hat Linux, OpenStack
              cloud infrastructure, and VMware virtualization—continuously
              deepening my expertise in distributed systems, AI engineering, and
              application security.
            </p>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default TechStackSection;
