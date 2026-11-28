import type { Achievement } from "@/types/portfolio";

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "nptel-java-topper",
    title: "NPTEL Programming in Java — Elite + Gold & Top 1%",
    issuer: "NPTEL & Nandha College of Technology",
    badge: "Featured Distinction",
    metricValue: "Top 1%",
    metricLabel: "National Ranking & College Topper Award",
    featured: true,
    summary:
      "Achieved Elite + Gold certification and a Top 1% ranking in NPTEL Programming in Java, accompanied by formal college recognition (NPTEL Topper Award).",
    details: [
      "Elite + Gold certification in NPTEL Programming in Java",
      "Ranked among the Top 1% of candidates",
      "Recognized by Nandha College of Technology with the NPTEL Topper Award for this Top 1% achievement",
    ],
  },
  {
    id: "leetcode-600",
    title: "600+ Problems Solved on LeetCode",
    issuer: "LeetCode",
    badge: "Algorithmic Practice",
    metricValue: "600+",
    metricLabel: "Problems Solved",
    summary:
      "Solved more than 600 algorithmic and data-structure problems on LeetCode, building fluency in systematic problem solving.",
    details: [
      "Documented 600+ problems solved across core Data Structures and Algorithms",
      "Public profile available at leetcode.com/u/DHANUSH-KUMAR_B",
    ],
    linkHref: "https://leetcode.com/u/DHANUSH-KUMAR_B/",
    linkLabel: "View LeetCode Profile",
  },
  {
    id: "innovation-day-award",
    title: "Innovation Day Project Presentation — Special Category Award",
    issuer: "Innovation Day",
    badge: "Project Recognition",
    metricValue: "Award",
    metricLabel: "Certificate & Prize",
    summary:
      "Won a Special Category Award with certificate and prize for presenting an engineering project at Innovation Day.",
    details: [
      "Special Category Award recipient",
      "Awarded certificate and prize for project presentation",
    ],
  },
  {
    id: "nptel-silver-courses",
    title: "NPTEL Elite + Silver Certifications",
    issuer: "NPTEL",
    badge: "Academic Merit",
    metricValue: "Elite + Silver",
    metricLabel: "Multiple Core CS Courses",
    summary:
      "Earned Elite + Silver recognition in The Joy of Computing using Python and Affective Computing.",
    details: [
      "The Joy of Computing using Python — Elite + Silver",
      "Affective Computing — Elite + Silver",
      "Cloud Computing — completed NPTEL course (specific award tier kept neutral pending verification of resume entries)",
    ],
  },
];
