import type { Project } from "@/types/portfolio";

export const PROJECTS: Project[] = [
  {
    id: "agricare-ai",
    slug: "agricare-ai",
    number: "01",
    name: "AgriCare AI — Crops Disease Prediction System",
    shortName: "AgriCare AI",
    year: "2026",
    category: "Artificial Intelligence and Full-Stack Development",
    featured: true,
    problemStatement:
      "Farmers and agricultural practitioners need accessible, understandable tools to identify crop diseases early, gauge severity, and review guidance in their own regional language.",
    summary:
      "An AI-powered crop disease detection platform using deep learning and Grad-CAM to identify diseases, visualize regions influencing predictions, and estimate disease severity across 10 crops, built with FastAPI, React, and support for 8 Indian languages.",
    overview:
      "AgriCare AI combines deep learning inference with a full-stack multilingual web platform. Built using FastAPI on the backend and React on the frontend, it supports 10 crops, user authentication, prediction history tracking, a searchable disease dictionary, PDF report generation, and an interface localized across 8 Indian languages.",
    solutionOverview:
      "Rather than surfacing an opaque classification label alone, the system pairs deep learning predictions with Grad-CAM visual heatmaps and severity estimation, storing results per authenticated user and exporting structured PDF reports.",
    technologies: [
      "React",
      "FastAPI",
      "Python",
      "Deep Learning",
      "Grad-CAM",
      "Authentication",
      "PDF Reports",
      "8 Indian Languages",
    ],
    highlights: [
      "AI-powered crop disease prediction across 10 supported crops",
      "Grad-CAM visualization highlighting regions influencing model output",
      "Disease severity estimation paired with prediction results",
      "User authentication and persisted prediction history",
      "Built-in disease dictionary for reference and exploration",
      "Downloadable PDF report generation for documented predictions",
      "Multilingual experience supporting 8 Indian languages",
      "Full-stack architecture built with React and FastAPI",
    ],
    conceptualDisclaimer:
      "Conceptual workflow & architecture derived from resume specifications—not independently verified implementation documentation or benchmarked clinical/field metrics.",
    architectureNodes: [
      {
        id: "client-ui",
        label: "Multilingual React Client",
        layer: "Presentation Layer",
        summary:
          "Handles crop image upload, authentication views, prediction history browsing, disease dictionary lookup, and language switching across 8 Indian languages.",
        technologies: ["React", "JavaScript", "8 Indian Languages"],
      },
      {
        id: "api-gateway",
        label: "FastAPI Application Server",
        layer: "Backend API",
        summary:
          "Exposes REST endpoints for user authentication, image submission, prediction history retrieval, disease reference data, and PDF report generation.",
        technologies: ["FastAPI", "Python", "Authentication"],
      },
      {
        id: "dl-engine",
        label: "Deep Learning Inference",
        layer: "AI Prediction",
        summary:
          "Processes uploaded leaf/crop imagery across 10 supported crops to predict candidate disease classes and estimate disease severity.",
        technologies: ["Deep Learning", "Python"],
      },
      {
        id: "gradcam-module",
        label: "Grad-CAM Explainability",
        layer: "Visual Attribution",
        summary:
          "Computes Gradient-weighted Class Activation Maps to highlight image regions that most strongly influenced the neural network's prediction. Note: Grad-CAM provides visual attribution insight and does not independently prove localization or severity accuracy.",
        technologies: ["Grad-CAM"],
      },
      {
        id: "records-reports",
        label: "History & PDF Report Builder",
        layer: "Persistence & Export",
        summary:
          "Logs prediction records for authenticated users and generates structured PDF reports combining classification, visual output, and severity details.",
        technologies: ["Prediction History", "PDF Reports"],
      },
    ],
    technicalConsiderations: [
      "Balancing image upload responsiveness with inference and Grad-CAM map generation on the FastAPI backend.",
      "Designing a consistent UI and disease dictionary experience across 8 Indian languages.",
      "Clarifying to users that Grad-CAM heatmaps illustrate model attention regions rather than serving as standalone proof of diagnostic accuracy.",
      "Securing user authentication and isolating per-user prediction history.",
    ],
    futureEnhancements: [
      "Proposal: Offline-capable progressive web capture for low-connectivity rural regions.",
      "Proposal: Expanded crop taxonomy and agronomic advisory feedback loops.",
      "Proposal: Formal field validation studies with agricultural specialists to benchmark real-world accuracy.",
    ],
  },
  {
    id: "car-to-car-emergency",
    slug: "car-to-car-emergency",
    number: "02",
    name: "Car-to-Car Emergency Communication System in Case of Car Pileup",
    shortName: "Car-to-Car Emergency System",
    year: "2025",
    category: "Real-Time Communication and Intelligent Road Safety",
    featured: false,
    problemStatement:
      "During low-visibility fog or sudden multi-vehicle collisions, trailing drivers often receive hazard information too late to brake safely, increasing pileup risk.",
    summary:
      "A real-time vehicle accident alert system that receives hardware sensor data and displays accident location, fog density, and impact level with live Google Maps integration, driver notifications, and a 1 km cascading alert mechanism across successive zones.",
    overview:
      "Developed using React, Node.js, and JavaScript alongside hardware sensor data integration and live Google Maps visualization, this project models real-time Car-to-Car accident and high-fog hazard alerting. Nearby vehicles relay warnings across successive 1 km zones so approaching drivers receive timely situational context.",
    solutionOverview:
      "When hardware sensors report an impact or hazardous fog condition, the Node.js backend ingests the telemetry and triggers live driver notifications and Google Maps markers, propagating cascading alerts across successive 1 km zones.",
    technologies: [
      "React",
      "Node.js",
      "JavaScript",
      "Google Maps Integration",
      "Hardware Sensor Data",
    ],
    highlights: [
      "Ingests real-time hardware sensor telemetry (location, fog density, impact level)",
      "Live Google Maps integration plotting accident location and zone context",
      "Immediate driver notifications for collision and high-fog hazards",
      "1 km cascading alert relay mechanism across successive road zones",
      "Real-time full-stack visualization built with React, Node.js, and JavaScript",
    ],
    conceptualDisclaimer:
      "Interactive diagrams and simulations on this page are illustrative conceptual demonstrations based on the resume description—not a certified or validated safety-critical road deployment.",
    architectureNodes: [
      {
        id: "sensor-ingest",
        label: "Hardware Sensor Telemetry",
        layer: "Input Source",
        summary:
          "Supplies real-time readings covering accident occurrence, geographic location, ambient fog density, and impact level.",
        technologies: ["Hardware Sensor Data"],
      },
      {
        id: "node-relay",
        label: "Node.js Alert Engine",
        layer: "Backend & Relay Logic",
        summary:
          "Receives incoming telemetry, evaluates accident/fog alert triggers, and coordinates cascading alert propagation across successive 1 km zones.",
        technologies: ["Node.js", "JavaScript"],
      },
      {
        id: "maps-layer",
        label: "Google Maps Integration",
        layer: "Geospatial Visualization",
        summary:
          "Renders live accident coordinates and affected zone context so drivers and monitors can immediately locate incidents.",
        technologies: ["Google Maps Integration"],
      },
      {
        id: "driver-ui",
        label: "React Driver Dashboard",
        layer: "Notification Interface",
        summary:
          "Displays accident location, fog density, impact level, and actionable driver hazard notifications in real time.",
        technologies: ["React", "JavaScript"],
      },
    ],
    technicalConsiderations: [
      "Maintaining clear alert prioritization so critical impact and high-fog alerts stand out immediately.",
      "Designing the 1 km successive-zone cascade logic to relay timely warnings to approaching vehicles without redundant alert storms.",
      "Distinguishing academic prototype behavior from automotive safety-critical certification standards.",
    ],
    futureEnhancements: [
      "Proposal: Integration with standardized V2X communication protocols and hardware-in-the-loop field testing.",
      "Proposal: Automated emergency services dispatch handoff with verified telemetry logs.",
      "Proposal: Adaptive alert radius tuning based on traffic speed and visibility thresholds.",
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
