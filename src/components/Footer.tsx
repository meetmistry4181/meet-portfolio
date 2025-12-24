import { motion } from "framer-motion";

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 1.4 }}
      className="border-t border-border px-4 py-8 text-center"
    >
      <div className="space-y-2">
        <p className="text-sm text-muted-foreground">
          <span className="text-primary">{'<'}</span>
          Crafted with passion & caffeine
          <span className="text-primary">{' />'}</span>
        </p>
        <p className="text-xs text-muted-foreground/60">
          © {new Date().getFullYear()} • All systems operational
        </p>
      </div>
    </motion.footer>
  );
};

export default Footer;
