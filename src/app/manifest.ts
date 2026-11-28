import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dhanush Kumar Boopathi — Portfolio",
    short_name: "DK Portfolio",
    description:
      "Portfolio of Dhanush Kumar B — Computer Science & Engineering student specializing in Java, Data Structures & Algorithms, Full-Stack Development, and Applied AI.",
    start_url: "/",
    display: "standalone",
    background_color: "#1B1717",
    theme_color: "#1B1717",
    orientation: "portrait-primary",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
