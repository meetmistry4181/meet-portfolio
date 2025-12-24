import { motion } from "framer-motion";
import TerminalCard from "./ui/TerminalCard";
import { Code, Database, Server, Globe } from "lucide-react";
import SectionWrapper from "./SectionWrapper";

const skills = [
  { icon: Code, title: "Frontend", items: "React, Tailwind, HTML, CSS" },
  { icon: Server, title: "Backend", items: "Node.js, Express, Java" },
  { icon: Database, title: "Database", items: "MongoDB, MySQL" },
  { icon: Globe, title: "Tools", items: "Git, GitHub, VS Code" },
];

const SkillsSection = () => {
  return (
     <section id="skills" className="px-4 py-12">
      <TerminalCard title="skills.dev" delay={0.2}>

        {/* Terminal command */}
        <div className="flex gap-2 text-sm mb-6">
          <span className="text-neon-green">➜</span>
          <span className="text-primary">~</span>
          <span className="text-muted-foreground">ls skills/</span>
        </div>

        {/* Skill Cards */}
        <div className="grid gap-4 md:grid-cols-2">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="rounded-lg border border-border bg-secondary/30 p-4"
            >
              <div className="flex items-center gap-2 mb-2">
                <skill.icon className="h-5 w-5 text-primary" />
                <h3 className="font-medium">{skill.title}</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                {skill.items}
              </p>
            </motion.div>
          ))}
        </div>

      </TerminalCard>
    </section>
  );
};

export default SkillsSection;
