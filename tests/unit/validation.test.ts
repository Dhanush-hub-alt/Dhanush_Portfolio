import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/validation/contact";

describe("Validation Schemas", () => {
  it("validates a proper contact payload", () => {
    const result = contactSchema.safeParse({
      fullName: "Recruiter Name",
      email: "recruiter@company.com",
      subject: "Software Engineer Role",
      message: "Hello Dhanush, we would love to schedule an introductory call.",
      website: "",
    });
    expect(result.success).toBe(true);
  });

  it("rejects invalid email and short message in contact schema", () => {
    const result = contactSchema.safeParse({
      fullName: "A",
      email: "not-an-email",
      subject: "Hi",
      message: "Short",
    });
    expect(result.success).toBe(false);
  });
});
