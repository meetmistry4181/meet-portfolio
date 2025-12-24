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
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
     className="rounded-xl border border-border bg-background/80 backdrop-blur-md shadow-lg w-full"

    >
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-border px-4 py-2">
        <span className="h-3 w-3 rounded-full bg-red-500" />
        <span className="h-3 w-3 rounded-full bg-yellow-500" />
        <span className="h-3 w-3 rounded-full bg-green-500" />
        <span className="ml-3 text-sm font-mono text-primary">
          ~/{title}
        </span>
      </div>

      {/* Content */}
      <div className="p-4 font-mono text-sm h-fit">
        {children}
      </div>
    </motion.div>
  );
};

export default TerminalCard;
