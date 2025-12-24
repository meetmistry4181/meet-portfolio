import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface GradientButtonProps {
  children: React.ReactNode;
  variant: "cyan" | "magenta" | "green" | "amber";
  icon?: LucideIcon;
  href?: string;
  className?: string;
  onClick?: () => void;
}

const variants = {
  cyan: "from-cyan to-cyan-glow hover:shadow-[0_0_30px_hsl(180_100%_50%/0.5)]",
  magenta: "from-magenta to-accent hover:shadow-[0_0_30px_hsl(320_100%_60%/0.5)]",
  green: "from-neon-green to-terminal-green hover:shadow-[0_0_30px_hsl(120_100%_50%/0.5)]",
  amber: "from-amber to-[hsl(25_100%_50%)] hover:shadow-[0_0_30px_hsl(35_100%_55%/0.5)]",
};

const GradientButton = ({ 
  children, 
  variant, 
  icon: Icon, 
  href, 
  className,
  onClick 
}: GradientButtonProps) => {
  const buttonClasses = cn(
    "group relative flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r px-6 py-3 font-mono text-sm font-medium text-background transition-all duration-300",
    variants[variant],
    className
  );

  const content = (
    <>
      {Icon && <Icon className="h-4 w-4" />}
      <span>{children}</span>
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
        className={buttonClasses}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={buttonClasses}
    >
      {content}
    </motion.button>
  );
};

export default GradientButton;
