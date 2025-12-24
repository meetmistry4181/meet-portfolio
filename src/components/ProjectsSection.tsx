import { motion } from "framer-motion";
import TerminalCard from "@/components/TerminalCard";
import { ExternalLink, Github } from "lucide-react";
import SectionWrapper from "./SectionWrapper";


const projects = [
  {
    title: "Developer Portfolio",
    description: "Modern full-stack portfolio built with React, Tailwind, and Framer Motion.",
    tech: ["React", "Tailwind", "TypeScript"],
    github: "#",
    live: "#",
  },
  {
    title: "Task Management App",
    description: "A productivity app with authentication and real-time updates.",
    tech: ["React", "Node.js", "MongoDB"],
    github: "#",
    live: "#",
  },
  {
    title: "LAMBORGHINI",
    description: "A CARS UPDATE.",
    tech: ["HTML", "CSS", "JAVASCRIPT","ANGULAR JS"],
    github: "https://github.com/meetmistry4181/lamborghini",
    live: "#",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="px-4 py-12">
      <TerminalCard title="projects" delay={0.2}>
        <div className="space-y-6">

          {/* Terminal command */}
          <div className="flex items-center gap-2 text-sm">
            <span className="text-neon-green">➜</span>
            <span className="text-primary">~</span>
            <span className="text-muted-foreground">ls projects/</span>
          </div>

          {/* Projects list */}
          <div className="space-y-4">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="rounded-lg border border-border bg-secondary/30 p-4"
              >
                <h3 className="text-lg font-semibold text-primary">
                  {project.title}
                </h3>

                <p className="mt-1 text-sm text-foreground/80">
                  {project.description}
                </p>

                {/* Tech stack */}
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tech.map((t, i) => (
                    <span
                      key={i}
                      className="rounded-md border border-border px-2 py-1 text-xs text-primary"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="mt-4 flex gap-4 text-sm">
                  <a
                    href={project.github}
                    target="_blank"
                    className="flex items-center gap-1 text-muted-foreground hover:text-primary"
                  >
                    <Github size={14} /> Code
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    className="flex items-center gap-1 text-muted-foreground hover:text-primary"
                  >
                    <ExternalLink size={14} /> Live
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </TerminalCard>
    </section>
  );
};

export default ProjectsSection;
