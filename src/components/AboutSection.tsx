import { motion } from "framer-motion";
import TerminalCard from "./TerminalCard";
import { Code2, Briefcase, GraduationCap, MapPin } from "lucide-react";

const AboutSection = () => {
  const highlights = [
    {
      icon: Code2,
      label: "Full-Stack Developer",
      color: "text-primary",
      link: "#skills",
    },
    {
      icon: Briefcase,
      label: "10+ Projects Built",
      color: "text-magenta",
      link: "#projects",
    },
    {
      icon: GraduationCap,
      label: "CSE Student",
      color: "text-neon-green",
      link: "#education",
    },
    {
      icon: MapPin,
      label: "Open to Internships",
      color: "text-amber",
      link: "#contact",
    },
  ];

  return (
    <section className="px-4 py-12">
      <TerminalCard title="about.me" delay={0.2}>
        <div className="space-y-6">
          {/* Command prompt */}
          <div className="flex items-start gap-2 text-sm">
            <span className="text-neon-green">➜</span>
            <span className="text-primary">~</span>
            <span className="text-muted-foreground">cat about.txt</span>
          </div>

          {/* About content */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-4 pl-6"
          >
            <p className="leading-relaxed text-foreground/90">
              I'm a passionate{" "}
              <span className="text-primary">full-stack developer</span> focused
              on building modern, scalable web applications. I enjoy working
              with contemporary technologies to craft clean user interfaces and
              reliable backend systems.
            </p>

            <p className="leading-relaxed text-foreground/90">
              As a{" "}
              <span className="text-neon-green">Computer Engineering student</span>,
              I continuously explore new tools, frameworks, and system design
              concepts to improve performance, maintainability, and user
              experience in everything I build.
            </p>
          </motion.div>

          {/* Highlights */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.12,
                },
              },
            }}
            className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4"
          >
            {highlights.map((item, index) => (
              <motion.a
                key={index}
                href={item.link}
                variants={{
                  hidden: { opacity: 0, y: 15 },
                  visible: { opacity: 1, y: 0 },
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="group flex cursor-pointer items-center gap-3 rounded-lg border border-primary/30 bg-background/60 p-4 backdrop-blur-sm transition-all hover:border-primary hover:bg-background/80"
              >
                <item.icon
                  className={`h-5 w-5 ${item.color} transition-transform group-hover:scale-110`}
                />
                <span className="text-xs text-foreground/80 group-hover:text-foreground">
                  {item.label}
                </span>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </TerminalCard>
    </section>
  );
};

export default AboutSection;
