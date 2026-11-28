import type { Internship, JourneyItem, Training } from "@/types/portfolio";

export const INTERNSHIPS: Internship[] = [
  {
    id: "iit-ropar",
    role: "MERN Stack Developer Intern",
    organization: "IIT Ropar",
    type: "Internship",
    focusTag: "Full-Stack Web Engineering",
    summary:
      "Completed an internship as a MERN Stack Developer Intern at IIT Ropar, as documented in the official resume.",
  },
  {
    id: "six-phrase",
    role: "Software Developer Intern",
    organization: "Six Phrase EduTech Private Limited",
    type: "Internship",
    focusTag: "Software Development",
    summary:
      "Completed an internship as a Software Developer Intern at Six Phrase EduTech Private Limited, as documented in the official resume.",
  },
];

export const TRAININGS: Training[] = [
  {
    id: "azhizen-advanced-fsd",
    program: "Advanced Full Stack Web Development Training",
    institution: "Azhizen Solutions",
    type: "Training",
    domain: "Full-Stack Development",
    summary: "Structured advanced training covering full-stack web development practices.",
  },
  {
    id: "training-trains-fsd",
    program: "Full Stack Web Development Training",
    institution: "Training Trains Software Technologies",
    type: "Training",
    domain: "Full-Stack Development",
    summary: "Foundational full-stack web engineering training program.",
  },
  {
    id: "bannari-cybersecurity",
    program: "Cyber Security Training",
    institution: "Bannari Amman Institute of Technology",
    type: "Training",
    domain: "Cyber Security",
    summary: "Technical training focused on cyber security fundamentals.",
  },
  {
    id: "sathyabama-additive",
    program: "Hands-on Training in Additive Manufacturing",
    institution: "Sathyabama Institute of Science and Technology",
    type: "Training",
    domain: "Additive Manufacturing",
    summary: "Hands-on interdisciplinary engineering training in additive manufacturing.",
  },
];

export const ENGINEERING_JOURNEY: JourneyItem[] = [
  {
    id: "hsc-2021-2023",
    kind: "Education",
    title: "Higher Secondary Education",
    organization: "Vani Vidyalaya Matriculation Higher Secondary School, Namakkal",
    date: "Jun 2021 – Mar 2023",
    summary: "Completed higher secondary schooling prior to undergraduate engineering studies.",
  },
  {
    id: "be-2023-2027",
    kind: "Education",
    title: "B.E. — Computer Science and Engineering",
    organization: "Nandha College of Technology (Autonomous), Erode",
    date: "Sep 2023 – May 2027",
    summary: "Pursuing undergraduate degree in Computer Science and Engineering.",
  },
  {
    id: "training-programs",
    kind: "Training",
    title: "Technical Training Programs (4 Completed)",
    organization:
      "Bannari Amman Institute of Technology • Sathyabama • Training Trains • Azhizen Solutions",
    summary:
      "Completed structured trainings spanning Full-Stack Web Development, Cyber Security, and Additive Manufacturing.",
  },
  {
    id: "internships-milestone",
    kind: "Internship",
    title: "Industry Internships",
    organization: "IIT Ropar (MERN Stack) • Six Phrase EduTech Pvt. Ltd. (Software Developer)",
    summary: "Applied software and full-stack development practices through two internships.",
  },
  {
    id: "car-emergency-2025",
    kind: "Project",
    title: "Car-to-Car Emergency Communication System",
    organization: "React • Node.js • JavaScript • Google Maps Integration",
    date: "2025",
    summary:
      "Built a real-time accident and fog alert prototype with a 1 km cascading alert mechanism.",
  },
  {
    id: "agricare-2026",
    kind: "Project",
    title: "AgriCare AI — Crops Disease Prediction System",
    organization: "FastAPI • React • Deep Learning • Grad-CAM",
    date: "2026",
    summary:
      "Developed a multilingual agricultural AI platform supporting 10 crops and 8 Indian languages.",
  },
  {
    id: "milestones-summary",
    kind: "Achievement",
    title: "NPTEL Top 1% (Java), 600+ LeetCode & Innovation Day Award",
    organization: "NPTEL • LeetCode • Innovation Day",
    summary:
      "Earned Elite + Gold & Top 1% in NPTEL Programming in Java, college Topper recognition, 600+ LeetCode problems, and a Special Category Award.",
  },
];
