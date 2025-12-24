import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";

const SocialLinks = () => {
  const socials = [
    { icon: Github, href: "#", label: "GitHub" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Mail, href: "#", label: "Email" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 1.2 }}
      className="flex justify-center gap-4 px-4 py-12"
    >
      {socials.map((social, index) => (
        <motion.a
          key={index}
          href={social.href}
          whileHover={{ scale: 1.1, y: -4 }}
          whileTap={{ scale: 0.95 }}
          className="group flex h-12 w-12 items-center justify-center rounded-lg border border-border bg-card transition-colors hover:border-primary hover:bg-primary/10"
          aria-label={social.label}
        >
          <social.icon className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-primary" />
        </motion.a>
      ))}
    </motion.div>
  );
};

export default SocialLinks;
