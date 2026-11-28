import { describe, expect, it } from "vitest";
import { PROFILE } from "@/config/portfolio";
import { CERTIFICATIONS } from "@/data/certifications";
import { INTERNSHIPS, TRAININGS } from "@/data/experience";
import { PROJECTS } from "@/data/projects";
import { SKILLS } from "@/data/skills";

describe("Verified Portfolio Data Integrity", () => {
  it("preserves exact contact info and external URLs", () => {
    expect(PROFILE.email).toBe("dhanush80729@gmail.com");
    expect(PROFILE.phone).toBe("+91 8072951713");
    expect(PROFILE.githubUsername).toBe("Dhanush-hub-alt");
    expect(PROFILE.leetcodeUsername).toBe("DHANUSH-KUMAR_B");
    expect(PROFILE.socialLinks.find((s) => s.id === "linkedin")?.href).toBe(
      "https://www.linkedin.com/in/dhanush-kumar-b-3058962bb/"
    );
  });

  it("does not introduce unverified skills like Docker, AWS, Kubernetes, or Spring Boot", () => {
    const names = SKILLS.map((s) => s.name.toLowerCase());
    expect(names).not.toContain("docker");
    expect(names).not.toContain("aws");
    expect(names).not.toContain("kubernetes");
    expect(names).not.toContain("spring boot");
    expect(names).toContain("java");
    expect(names).toContain("fastapi");
    expect(names).toContain("grad-cam");
  });

  it("keeps NPTEL Cloud Computing award tier unspecified pending verification", () => {
    const cloudCert = CERTIFICATIONS.find((c) => c.id === "nptel-cloud-computing");
    expect(cloudCert).toBeDefined();
    expect(cloudCert?.classification).toBeUndefined();
  });

  it("separates internships from training programs and lists both verified projects", () => {
    expect(INTERNSHIPS).toHaveLength(2);
    expect(TRAININGS).toHaveLength(4);
    expect(PROJECTS.map((p) => p.slug)).toEqual(["agricare-ai", "car-to-car-emergency"]);
  });
});
