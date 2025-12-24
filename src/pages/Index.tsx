import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import NavigationPanel from "@/components/NavigationPanel";
import SocialLinks from "@/components/SocialLinks";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import SkillsSection from "@/components/SkillsSection";
import EducationSection from "@/components/EducationSection";
import ContactSection from "@/components/ContactSection";
import ProjectsSection from "@/components/ProjectsSection";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Meet Mistry - Full Stack Developer Portfolio</title>
        <meta
          name="description"
          content="Full Stack Developer passionate about building elegant, scalable web applications. View my projects, experience, and get in touch."
        />
      </Helmet>

      <main className="relative bg-background scanlines py-16">
        {/* Grid background */}
        <div
          className="pointer-events-none fixed inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(hsl(var(--primary)) 1px, transparent 1px),
              linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
          }}
        />

        <div className="container relative z-10 mx-auto max-w-4xl space-y-24">
          <HeroSection />

          {/* About + Navigation */}
          <div className="grid gap-8 md:grid-cols-2 items-start">
            <AboutSection />
            <NavigationPanel />
          </div>

          {/* ✅ PROJECTS SECTION (THIS WAS MISSING) */}
          <ProjectsSection />

          {/* Other sections */}
          <SkillsSection />
          <EducationSection />
          <ContactSection />

          <SocialLinks />
          <Footer />
        </div>
      </main>
    </>
  );
};

export default Index;
