import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

type PortfolioIntroComponent =
  typeof import("@/components/portfolio/PortfolioIntro").PortfolioIntro;
let PortfolioIntro: PortfolioIntroComponent;

describe("Portfolio introduction", () => {
  beforeEach(async () => {
    vi.resetModules();
    window.sessionStorage.clear();
    vi.useFakeTimers();
    vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    ({ PortfolioIntro } = await import("@/components/portfolio/PortfolioIntro"));
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("shows the intro on a fresh page load even if an old session flag exists", () => {
    window.sessionStorage.setItem("portfolio-intro-played", "1");
    const { container } = render(
      <PortfolioIntro>
        <main>Portfolio</main>
      </PortfolioIntro>,
    );

    expect(screen.getByRole("region", { name: "Portfolio introduction" })).toBeVisible();
    expect(screen.getByRole("button", { name: "Enter Portfolio" })).toBeVisible();
    expect(container.querySelector("main")?.parentElement).toHaveAttribute("inert");
    expect(document.documentElement.style.overflow).toBe("hidden");
    expect(document.body.style.overflow).toBe("hidden");
  });

  it("reveals the portfolio with an upward transition after the visitor enters", () => {
    const { container, unmount } = render(
      <PortfolioIntro>
        <main>Portfolio</main>
      </PortfolioIntro>,
    );
    const intro = screen.getByRole("region", { name: "Portfolio introduction" });

    fireEvent.click(screen.getByRole("button", { name: "Enter Portfolio" }));
    expect(intro).toHaveAttribute("data-phase", "leaving");
    expect(HTMLMediaElement.prototype.pause).toHaveBeenCalled();

    act(() => vi.advanceTimersByTime(1799));
    expect(intro).toHaveAttribute("data-phase", "leaving");

    act(() => vi.advanceTimersByTime(1));

    expect(container.querySelector(".portfolio-intro")).toBeNull();
    expect(screen.getByRole("main")).toBeVisible();
    expect(document.documentElement.style.overflow).toBe("");
    expect(document.body.style.overflow).toBe("");
    unmount();

    render(
      <PortfolioIntro>
        <main>Portfolio</main>
      </PortfolioIntro>,
    );
    expect(screen.queryByRole("region", { name: "Portfolio introduction" })).toBeNull();
  });

  it("keeps the enter button available when the intro video fails", () => {
    const { container } = render(
      <PortfolioIntro>
        <main>Portfolio</main>
      </PortfolioIntro>,
    );
    const video = container.querySelector("video");
    if (!video) throw new Error("Video missing");

    fireEvent.error(video);

    expect(screen.getByRole("status")).toHaveTextContent("The introduction video is unavailable");
    expect(screen.getByRole("button", { name: "Enter Portfolio" })).toBeVisible();
  });

  it("slows playback and automatically reveals the portfolio after the film ends", () => {
    const { container } = render(
      <PortfolioIntro>
        <main>Portfolio</main>
      </PortfolioIntro>,
    );
    const video = container.querySelector("video");
    if (!video) throw new Error("Video missing");

    fireEvent.loadedMetadata(video);
    expect(video.playbackRate).toBe(0.85);

    Object.defineProperty(video, "duration", { configurable: true, value: 10 });
    Object.defineProperty(video, "currentTime", { configurable: true, value: 4 });
    fireEvent.timeUpdate(video);

    const button = screen.getByRole("button", { name: "Enter Portfolio" });
    const progress = screen.getByRole("progressbar", { name: "Intro video progress" });
    expect(
      button.compareDocumentPosition(progress) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(progress).toHaveAttribute("aria-valuenow", "40");
    expect(progress).toHaveTextContent(/^40%$/);
    expect(container.querySelector(".portfolio-intro__progress-track")).toBeNull();

    Object.defineProperty(video, "currentTime", { configurable: true, value: 10 });
    fireEvent.ended(video);

    const intro = screen.getByRole("region", { name: "Portfolio introduction" });
    expect(progress).toHaveAttribute("aria-valuenow", "100");
    expect(intro).toHaveAttribute("data-phase", "playing");
    expect(screen.getByRole("button", { name: "Enter Portfolio" })).toBeVisible();

    act(() => vi.advanceTimersByTime(699));
    expect(intro).toHaveAttribute("data-phase", "playing");

    act(() => vi.advanceTimersByTime(1));
    expect(intro).toHaveAttribute("data-phase", "leaving");

    act(() => vi.advanceTimersByTime(1799));
    expect(intro).toHaveAttribute("data-phase", "leaving");

    act(() => vi.advanceTimersByTime(1));
    expect(container.querySelector(".portfolio-intro")).toBeNull();
    expect(screen.getByRole("main")).toBeVisible();
  });
});
