import { motion } from "framer-motion";
import { ReactNode } from "react";

interface TerminalCardProps {
  title: string;
  children: ReactNode;
  delay?: number;
}

const TerminalCard = ({ title, children, delay = 0 }: TerminalCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="
        w-full max-w-md mx-auto
        rounded-xl
        border border-cyan-400/30
        bg-black/60
        backdrop-blur-md
        shadow-lg
        overflow-hidden
      "
    >
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-2 border-b border-cyan-400/20">
        <span className="h-3 w-3 rounded-full bg-red-500" />
        <span className="h-3 w-3 rounded-full bg-yellow-400" />
        <span className="h-3 w-3 rounded-full bg-green-500" />
        <span className="ml-3 text-sm font-mono text-cyan-300">
          ~/{title}
        </span>
      </div>

      {/* Content */}
      <div className="p-4 font-mono text-sm text-foreground">
        {children}
      </div>
    </motion.div>
  );
};

export default TerminalCard;
