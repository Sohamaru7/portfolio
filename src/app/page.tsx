import { ContactSection } from "@/components/contact";
import { Hero } from "@/components/hero";
import { AboutSection, ExperienceSection, SkillsSection } from "@/components/profile";
import { WorkSection } from "@/components/work/work-section";

export default function Home() {
  return (
    <>
      <Hero />
      <WorkSection />
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <ContactSection />
    </>
  );
}
