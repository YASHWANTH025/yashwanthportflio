import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { TechOrbit } from "@/components/portfolio/TechOrbit";
import { orbitRings } from "@/components/portfolio/techData";

class MockIntersectionObserver {
  observe() {}
  disconnect() {}
}

class MockResizeObserver {
  observe() {}
  disconnect() {}
}

beforeEach(() => {
  vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
  vi.stubGlobal("ResizeObserver", MockResizeObserver);
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("Skills technology orbit", () => {
  it("renders the reference composition and authentic technology buttons", () => {
    const { container } = render(<TechOrbit />);

    expect(container.querySelector("svg.skills-orbit__svg")).toHaveAttribute(
      "viewBox",
      "0 0 840 683",
    );
    expect(container.querySelectorAll(".skills-orbit__top-button")).toHaveLength(13);
    expect(container.querySelectorAll(".skills-orbit__moving-button")).toHaveLength(15);
    const rings = container.querySelectorAll(".skills-orbit__ring");
    expect(rings).toHaveLength(3);
    expect(Array.from(rings, (ring) => ring.getAttribute("rx"))).toEqual(["346", "302", "262"]);
    expect(orbitRings.every((ring) => Math.abs(ring.speed) < 0.00005)).toBe(true);
    expect(screen.getByRole("button", { name: "Tailwind CSS" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
  });

  it("shows the selected technology in the pill and retains the latest selection", () => {
    render(<TechOrbit />);

    const figma = screen.getByRole("button", { name: "Figma" });
    const docker = screen.getByRole("button", { name: "Docker" });

    fireEvent.click(figma);
    expect(screen.getByRole("status")).toHaveTextContent("Figma");
    expect(figma).toHaveAttribute("aria-pressed", "true");

    fireEvent.click(docker);
    expect(screen.getByRole("status")).toHaveTextContent("Docker");
    expect(figma).toHaveAttribute("aria-pressed", "false");
    expect(docker).toHaveAttribute("aria-pressed", "true");
  });
});
