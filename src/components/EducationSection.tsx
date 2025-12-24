import { motion } from "framer-motion";
import TerminalCard from "@/components/ui/TerminalCard";
import { GraduationCap } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
const EducationSection = () => {
  return (
    <section id="experience" className="px-4 py-12">

      <TerminalCard title="education.log" delay={0.2}>

        {/* Terminal command */}
        <div className="flex gap-2 text-sm mb-6">
          <span className="text-neon-green">➜</span>
          <span className="text-primary">~</span>
          <span className="text-muted-foreground">cat education.txt</span>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-lg border border-border bg-secondary/30 p-4"
        >
          <div className="flex items-center gap-2 mb-2">
            <GraduationCap className="h-5 w-5 text-primary" />
            <h3 className="font-medium">
              B.Tech in Computer Science & Engineering
            </h3>
          </div>
          <p className="text-sm text-muted-foreground">
            Indus University • 2023 – 2027
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Strong foundation in Data Structures, OOP, DBMS, Web Development,
            and Software Engineering.
          </p>
        </motion.div>

      </TerminalCard>
    </section>
  );
};

export default EducationSection;
