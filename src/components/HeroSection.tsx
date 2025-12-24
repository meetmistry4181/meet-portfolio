import { motion } from "framer-motion";
import TypewriterText from "./TypewriterText";

const HeroSection = () => {
  return (
    <section className="relative flex min-h-[60vh] flex-col items-center justify-center px-4 py-20">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            opacity: [0.3, 0.5, 0.3],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-primary/10 blur-3xl"
        />
        <motion.div
          animate={{
            opacity: [0.2, 0.4, 0.2],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute right-1/4 top-1/3 h-48 w-48 rounded-full bg-magenta/10 blur-3xl"
        />
      </div>

      <div className="relative z-10 text-center">
        {/* Greeting */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-4 py-2"
        >
          <span className="text-muted-foreground">$</span>
          <span className="text-foreground">Hello, World</span>
          <motion.span
            animate={{ rotate: [0, 20, 0] }}
            transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
            className="text-2xl"
          >
            👋
          </motion.span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-4 text-4xl font-bold md:text-6xl lg:text-7xl"
        >
          <span className="text-foreground">I'm </span>
          <span className="glow-text-cyan text-primary">MEET MISTRY</span>
        </motion.h1>

        {/* Subtitle with typewriter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-8 text-xl text-muted-foreground md:text-2xl"
        >
          <span className="text-primary">&lt;</span>
          <TypewriterText text="Full Stack Developer | CSE Student
" delay={0.8} />
          <span className="text-primary"> /&gt;</span>
        </motion.div>

        {/* Status indicator */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="inline-flex items-center gap-3 rounded-lg border border-neon-green/30 bg-neon-green/5 px-4 py-2"
        >
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon-green opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-neon-green" />
          </span>
          <span className="text-sm text-neon-green">Open to Internships & Full-Time Roles
</span>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
