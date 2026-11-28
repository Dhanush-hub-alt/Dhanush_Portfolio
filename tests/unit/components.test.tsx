import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SkillsShowcase } from "@/components/skills/SkillsShowcase";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { ThemeSwitcher } from "@/components/theme/ThemeSwitcher";

describe("Interactive UI Components", () => {
  it("filters technical skills by category", () => {
    render(<SkillsShowcase />);
    expect(screen.getByText("Grad-CAM")).toBeInTheDocument();

    const backendTab = screen.getByRole("tab", { name: /Backend/i });
    fireEvent.click(backendTab);

    expect(screen.getByText("FastAPI")).toBeInTheDocument();
    expect(screen.getByText("Node.js")).toBeInTheDocument();
    expect(screen.queryByText("Grad-CAM")).not.toBeInTheDocument();
  });

  it("toggles between dark and light themes with a single icon button (no system mode)", () => {
    render(
      <ThemeProvider>
        <ThemeSwitcher />
      </ThemeProvider>
    );

    expect(screen.queryByText(/System/i)).not.toBeInTheDocument();
    const toLightBtn = screen.getByRole("button", { name: "Switch to light theme" });
    fireEvent.click(toLightBtn);
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");

    const toDarkBtn = screen.getByRole("button", { name: "Switch to dark theme" });
    fireEvent.click(toDarkBtn);
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
  });
});
