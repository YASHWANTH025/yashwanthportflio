import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ProjectsExperience } from "@/components/portfolio/ProjectsExperience";
import { projects } from "@/lib/resume";

vi.mock("gsap", () => ({
  gsap: {
    registerPlugin: vi.fn(),
    context: vi.fn((callback: () => void) => {
      callback();
      return { revert: vi.fn() };
    }),
    fromTo: vi.fn(),
    to: vi.fn((_target: unknown, options: { onComplete?: () => void }) => {
      options.onComplete?.();
    }),
  },
}));

vi.mock("gsap/Flip", () => ({
  Flip: {
    getState: vi.fn(() => ({})),
    from: vi.fn((_state: unknown, options?: { onComplete?: () => void }) => {
      options?.onComplete?.();
    }),
  },
}));

vi.mock("gsap/ScrollTrigger", () => ({
  ScrollTrigger: { refresh: vi.fn() },
}));

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

describe("Projects experience", () => {
  it("uses only the existing project catalogue and exposes both browsing views", () => {
    render(<ProjectsExperience />);

    expect(screen.getByRole("heading", { name: "Selected work, end to end." })).toBeVisible();
    expect(screen.getAllByRole("article")).toHaveLength(projects.length);
    for (const project of projects) {
      expect(
        screen.getByRole("button", { name: `Open ${project.title} project details` }),
      ).toBeVisible();
    }

    fireEvent.click(screen.getByRole("button", { name: /Switch view/i }));

    expect(screen.getByRole("region", { name: "Project browser" })).toHaveAttribute(
      "aria-roledescription",
      "carousel",
    );
    expect(screen.getByRole("progressbar", { name: "Project browsing progress" })).toHaveAttribute(
      "aria-valuenow",
      "1",
    );
  });

  it("navigates projects and opens a full-screen detail that closes on Escape", () => {
    render(<ProjectsExperience />);
    fireEvent.click(screen.getByRole("button", { name: /Switch view/i }));
    fireEvent.click(screen.getByRole("button", { name: "Next project" }));

    expect(screen.getByText(/Annual Report Portal, project 02 of 04/)).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: "Open Annual Report Portal project details" }),
    );
    expect(screen.getByRole("dialog", { name: "Annual Report Portal" })).toBeVisible();
    expect(screen.getByText("PROJECT NOTES")).toBeVisible();
    expect(
      screen.queryByRole("link", { name: /live project|repository/i }),
    ).not.toBeInTheDocument();

    fireEvent.keyDown(document, { key: "Escape" });

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("supports keyboard and wheel navigation in Card View", () => {
    const { container } = render(<ProjectsExperience />);
    fireEvent.click(screen.getByRole("button", { name: /Switch view/i }));

    fireEvent.keyDown(document, { key: "ArrowRight" });
    expect(screen.getByText("Annual Report Portal, project 02 of 04")).toBeInTheDocument();

    const entries = container.querySelector(".projects-experience__entries");
    if (!entries) throw new Error("Project browser missing");
    fireEvent.wheel(entries, { deltaY: 100 });

    expect(screen.getByText("ResumeAI, project 03 of 04")).toBeInTheDocument();
    expect(screen.getByRole("progressbar", { name: "Project browsing progress" })).toHaveAttribute(
      "aria-valuenow",
      "3",
    );
  });

  it("renders the existing links and project notes in detail without adding unavailable metadata", () => {
    render(<ProjectsExperience />);
    fireEvent.click(screen.getByRole("button", { name: "Open StudyQuest project details" }));

    expect(screen.getByRole("dialog", { name: "StudyQuest" })).toBeVisible();
    expect(screen.getByRole("link", { name: /Visit live project/i })).toHaveAttribute(
      "href",
      projects[0].liveUrl,
    );
    expect(screen.getByRole("link", { name: /View GitHub repository/i })).toHaveAttribute(
      "href",
      projects[0].githubUrl,
    );
    expect(screen.queryByText("COMPLETED")).not.toBeInTheDocument();
    expect(screen.queryByText("AWARDS")).not.toBeInTheDocument();
  });
});
