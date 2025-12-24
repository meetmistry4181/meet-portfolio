import TerminalCard from "./TerminalCard";
import { Rocket, Briefcase, Trophy, Mail } from "lucide-react";

const NavigationPanel = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <TerminalCard title="navigation.hub" delay={0.3}>
      <div className="grid grid-cols-2 gap-3 w-[260px]">
        <button onClick={() => scrollTo("projects")} className="nav-btn bg-red-400">Projects</button>
        <button onClick={() => scrollTo("experience")} className="nav-btn bg-pink-500">Experience</button>
        <button onClick={() => scrollTo("skills")} className="nav-btn bg-green-400">Skills</button>
        <button onClick={() => scrollTo("contact")} className="nav-btn bg-orange-400">Contact</button>
      </div>
    </TerminalCard>
  );
};

export default NavigationPanel;

