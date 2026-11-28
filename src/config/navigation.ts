import type { NavigationItem } from "@/types/portfolio";

export const PRIMARY_NAV_ITEMS: NavigationItem[] = [
  { label: "Home", href: "/", description: "Portfolio overview and highlights" },
  { label: "About", href: "/about", description: "Academic background & philosophy" },
  { label: "Projects", href: "/projects", description: "Featured engineering case studies" },
  { label: "Experience", href: "/experience", description: "Internships and training programs" },
  { label: "Education", href: "/education", description: "Academic timeline & credentials" },
  { label: "Achievements", href: "/achievements", description: "NPTEL, LeetCode & awards" },
  { label: "Certifications", href: "/certifications", description: "Oracle, HackerRank & NPTEL" },
  { label: "Contact", href: "/contact", description: "Direct contact & inquiry form" },
];

export const HOME_SECTION_LINKS: NavigationItem[] = [
  { label: "01 / Introduction", href: "/#introduction", sectionId: "introduction" },
  { label: "02 / The Engineer", href: "/#about", sectionId: "about" },
  { label: "03 / Technical Arsenal", href: "/#skills", sectionId: "skills" },
  { label: "04 / Selected Work", href: "/#projects", sectionId: "projects" },
  { label: "05 / Internships & Training", href: "/#experience", sectionId: "experience" },
  { label: "06 / Education", href: "/#education", sectionId: "education" },
  { label: "07 / Milestones", href: "/#milestones", sectionId: "milestones" },
  { label: "08 / Certifications", href: "/#certifications", sectionId: "certifications" },
  { label: "09 / Developer Activity", href: "/#activity", sectionId: "activity" },
  { label: "10 / Let's Connect", href: "/#contact", sectionId: "contact" },
];
