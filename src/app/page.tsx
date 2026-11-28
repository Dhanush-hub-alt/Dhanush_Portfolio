import { AchievementsAndCerts } from "@/components/achievements/AchievementsAndCerts";
import { CertificationsSection } from "@/components/achievements/CertificationsSection";
import { HighlightsBento } from "@/components/achievements/HighlightsBento";
import { ExperienceSection } from "@/components/experience/ExperienceSection";
import { HeroSection } from "@/components/hero/HeroSection";
import { ProjectsShowcase } from "@/components/projects/ProjectsShowcase";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { DeveloperActivityDashboard } from "@/components/sections/DeveloperActivityDashboard";
import { EducationSection } from "@/components/sections/EducationSection";
import { SkillsShowcase } from "@/components/skills/SkillsShowcase";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HighlightsBento />
      <AboutSection />
      <SkillsShowcase />
      <ProjectsShowcase />
      <ExperienceSection />
      <EducationSection />
      <AchievementsAndCerts compact />
      <CertificationsSection />
      <DeveloperActivityDashboard />
      <ContactSection />
    </>
  );
}
