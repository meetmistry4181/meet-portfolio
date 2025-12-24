import { ReactNode } from "react";

interface SectionWrapperProps {
  id?: string;
  children: ReactNode;
}

const SectionWrapper = ({ id, children }: SectionWrapperProps) => {
  return (
    <section
      id={id}
      className="px-4 py-12 max-w-4xl mx-auto"
    >
      {children}
    </section>
  );
};

export default SectionWrapper;
