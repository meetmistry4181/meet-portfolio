import { motion } from "framer-motion";
import TerminalCard from "@/components/ui/TerminalCard";
import { Mail, Linkedin, Github } from "lucide-react";
import SectionWrapper from "./SectionWrapper";

const ContactSection = () => {
  return (
    <section id="contact" className="px-4 py-12">

      <TerminalCard title="contact.sh" delay={0.2}>

        {/* Terminal command */}
        <div className="flex gap-2 text-sm mb-6">
          <span className="text-neon-green">➜</span>
          <span className="text-primary">~</span>
          <span className="text-muted-foreground">./connect</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid gap-4 md:grid-cols-3"
        >
          <a href="mailto:yourmail@gmail.com" className="contact-card">
            <Mail /> Email
          </a>
          <a href="https://linkedin.com" className="contact-card">
            <Linkedin /> LinkedIn
          </a>
          <a href="https://github.com" className="contact-card">
            <Github /> GitHub
          </a>
        </motion.div>

      </TerminalCard>
    </section>
  );
};

export default ContactSection;
