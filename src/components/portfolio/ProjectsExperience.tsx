import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, X } from "lucide-react";
import type { Project } from "@/lib/resume";
import { projects } from "@/lib/resume";
import { publicAsset } from "@/lib/public-asset";
import { ProjectPreview } from "./ProjectPreview";
import "./ProjectsExperience.css";

type ProjectView = "catalog" | "card";

const projectCount = projects.length;
const projectNumber = (index: number) => String(index + 1).padStart(2, "0");
const projectTotal = String(projectCount).padStart(2, "0");

let gsapPluginsRegistered = false;

function registerGsapPlugins() {
  if (gsapPluginsRegistered) return;
  gsap.registerPlugin(Flip, ScrollTrigger);
  gsapPluginsRegistered = true;
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="projects-experience__links">
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noreferrer noopener">
          Visit live project <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      )}
      {project.githubUrl && (
        <a href={project.githubUrl} target="_blank" rel="noreferrer noopener">
          <Github size={16} aria-hidden="true" /> View GitHub repository
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

export function ProjectsExperience() {
  const [view, setView] = useState<ProjectView>("catalog");
  const [activeIndex, setActiveIndex] = useState(0);
  const [detailIndex, setDetailIndex] = useState<number | null>(null);
  const [isClosing, setIsClosing] = useState(false);
  const catalogRef = useRef<HTMLDivElement | null>(null);
  const entriesRef = useRef<HTMLDivElement | null>(null);
  const detailRef = useRef<HTMLDivElement | null>(null);
  const detailVisualRef = useRef<HTMLDivElement | null>(null);
  const detailTitleRef = useRef<HTMLHeadingElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const cursorRef = useRef<HTMLSpanElement | null>(null);
  const entryNodesRef = useRef(new Map<string, HTMLElement>());
  const focusOriginRef = useRef<HTMLElement | null>(null);
  const pendingOpenStateRef = useRef<ReturnType<typeof Flip.getState> | null>(null);
  const pendingNavigationRef = useRef(0);
  const transitioningRef = useRef(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const activeIndexRef = useRef(activeIndex);
  const viewRef = useRef(view);
  const detailIndexRef = useRef(detailIndex);
  const closingRef = useRef(isClosing);
  const detailEntrancePlayedRef = useRef(false);
  const isDetailOpen = detailIndex !== null;

  activeIndexRef.current = activeIndex;
  viewRef.current = view;
  detailIndexRef.current = detailIndex;
  closingRef.current = isClosing;

  const setEntryRef = useCallback((id: string, node: HTMLElement | null) => {
    if (node) entryNodesRef.current.set(id, node);
    else entryNodesRef.current.delete(id);
  }, []);

  const navigateProject = useCallback((direction: number) => {
    if (transitioningRef.current) return;
    const currentIndex = activeIndexRef.current;
    const nextIndex = (currentIndex + direction + projectCount) % projectCount;
    if (nextIndex === currentIndex) return;

    if (prefersReducedMotion()) {
      pendingNavigationRef.current = 0;
      setActiveIndex(nextIndex);
      return;
    }

    const currentProject = projects[currentIndex];
    const currentEntry = entryNodesRef.current.get(currentProject.id);
    const currentVisual =
      detailIndexRef.current !== null
        ? detailVisualRef.current
        : currentEntry?.querySelector<HTMLElement>("[data-project-visual]");
    const currentTitle =
      detailIndexRef.current !== null ? detailTitleRef.current : currentEntry?.querySelector("h3");
    const outgoing = [currentVisual, currentTitle].filter(
      (element): element is HTMLElement => element instanceof HTMLElement,
    );

    if (!outgoing.length) {
      setActiveIndex(nextIndex);
      return;
    }

    transitioningRef.current = true;
    gsap.to(outgoing, {
      autoAlpha: 0,
      y: direction > 0 ? -20 : 20,
      scale: 0.98,
      duration: 0.22,
      ease: "power2.in",
      onComplete: () => {
        pendingNavigationRef.current = direction;
        setActiveIndex(nextIndex);
        transitioningRef.current = false;
      },
    });
  }, []);

  const openProject = useCallback((index: number, trigger: HTMLElement) => {
    if (detailIndexRef.current !== null || closingRef.current) return;
    registerGsapPlugins();

    const project = projects[index];
    const entry = entryNodesRef.current.get(project.id);
    const visual = entry?.querySelector<HTMLElement>("[data-project-visual]");
    const title = entry?.querySelector<HTMLElement>("[data-project-title]");
    const source = [visual, title].filter(
      (element): element is HTMLElement => element instanceof HTMLElement,
    );

    focusOriginRef.current = trigger;
    pendingOpenStateRef.current = source.length ? Flip.getState(source) : null;
    activeIndexRef.current = index;
    setActiveIndex(index);
    detailIndexRef.current = index;
    setDetailIndex(index);
  }, []);

  const closeProject = useCallback(() => {
    const currentIndex = detailIndexRef.current;
    if (currentIndex === null || closingRef.current) return;
    const restoreFocus = () => {
      window.requestAnimationFrame(() => {
        focusOriginRef.current?.focus();
        focusOriginRef.current = null;
      });
    };

    const project = projects[currentIndex];
    const source = [detailVisualRef.current, detailTitleRef.current].filter(
      (element): element is HTMLElement => element instanceof HTMLElement,
    );
    const entry = entryNodesRef.current.get(project.id);
    const target = [
      entry?.querySelector<HTMLElement>("[data-project-visual]"),
      entry?.querySelector<HTMLElement>("[data-project-title]"),
    ].filter((element): element is HTMLElement => element instanceof HTMLElement);

    if (prefersReducedMotion() || !source.length || !target.length) {
      detailIndexRef.current = null;
      setDetailIndex(null);
      setIsClosing(false);
      restoreFocus();
      return;
    }

    registerGsapPlugins();
    closingRef.current = true;
    setIsClosing(true);
    const state = Flip.getState(source);
    const backdrop = detailRef.current?.querySelector<HTMLElement>(
      ".projects-experience__detail-backdrop",
    );
    if (backdrop) {
      gsap.to(backdrop, { opacity: 0, duration: 0.78, ease: "power2.inOut" });
    }

    Flip.from(state, {
      targets: target,
      absolute: true,
      scale: true,
      duration: 0.82,
      ease: "power3.inOut",
      onComplete: () => {
        detailIndexRef.current = null;
        closingRef.current = false;
        setDetailIndex(null);
        setIsClosing(false);
        restoreFocus();
      },
    });
  }, []);

  const switchView = useCallback(() => {
    if (detailIndexRef.current !== null || transitioningRef.current) return;
    registerGsapPlugins();
    const entries = Array.from(entryNodesRef.current.values());
    const state = Flip.getState(entries);
    const nextView = viewRef.current === "catalog" ? "card" : "catalog";

    flushSync(() => setView(nextView));
    viewRef.current = nextView;
    Flip.from(state, {
      targets: entries,
      absolute: true,
      scale: true,
      duration: prefersReducedMotion() ? 0 : 0.82,
      ease: "power3.inOut",
      stagger: nextView === "catalog" ? 0.035 : 0,
      onComplete: () => ScrollTrigger.refresh(),
    });
  }, []);

  useEffect(() => {
    const root = catalogRef.current;
    if (!root) return;
    registerGsapPlugins();
    if (prefersReducedMotion()) return;

    const context = gsap.context(() => {
      root.querySelectorAll<HTMLElement>(".projects-experience__entry").forEach((entry) => {
        const targets = entry.querySelectorAll<HTMLElement>("[data-project-reveal]");
        gsap.fromTo(
          targets,
          { autoAlpha: 0, y: 28 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "opacity,visibility,transform",
            scrollTrigger: { trigger: entry, start: "top 84%", once: true },
          },
        );
      });
    }, root);

    ScrollTrigger.refresh();
    return () => {
      context.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  useLayoutEffect(() => {
    const direction = pendingNavigationRef.current;
    if (!direction) return;
    pendingNavigationRef.current = 0;

    const entry = entryNodesRef.current.get(projects[activeIndex].id);
    const visual =
      detailIndex !== null
        ? detailVisualRef.current
        : entry?.querySelector<HTMLElement>("[data-project-visual]");
    const title =
      detailIndex !== null ? detailTitleRef.current : entry?.querySelector<HTMLElement>("h3");
    const incoming = [visual, title].filter(
      (element): element is HTMLElement => element instanceof HTMLElement,
    );
    gsap.fromTo(
      incoming,
      { autoAlpha: 0, y: direction > 0 ? 20 : -20, scale: 0.98 },
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: prefersReducedMotion() ? 0 : 0.48,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "opacity,visibility,transform",
      },
    );
  }, [activeIndex, detailIndex]);

  useLayoutEffect(() => {
    if (detailIndex === null) {
      detailEntrancePlayedRef.current = false;
      return;
    }
    if (detailEntrancePlayedRef.current) return;
    detailEntrancePlayedRef.current = true;
    registerGsapPlugins();
    closeButtonRef.current?.focus();

    const state = pendingOpenStateRef.current;
    pendingOpenStateRef.current = null;
    const targets = [detailVisualRef.current, detailTitleRef.current].filter(
      (element): element is HTMLElement => element instanceof HTMLElement,
    );
    const backdrop = detailRef.current?.querySelector<HTMLElement>(
      ".projects-experience__detail-backdrop",
    );

    if (prefersReducedMotion()) {
      if (backdrop) gsap.set(backdrop, { opacity: 1 });
      return;
    }

    if (state && targets.length) {
      Flip.from(state, {
        targets,
        absolute: true,
        scale: true,
        duration: 0.98,
        ease: "power3.inOut",
      });
    }
    if (backdrop) gsap.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.72 });
    const reveals = detailRef.current?.querySelectorAll<HTMLElement>("[data-detail-reveal]");
    if (reveals?.length) {
      gsap.fromTo(
        reveals,
        { autoAlpha: 0, y: 22 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          delay: 0.3,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "opacity,visibility,transform",
        },
      );
    }
  }, [detailIndex]);

  useEffect(() => {
    if (!isDetailOpen) return;
    const htmlOverflow = document.documentElement.style.overflow;
    const bodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = htmlOverflow;
      document.body.style.overflow = bodyOverflow;
    };
  }, [isDetailOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      if (event.key === "Escape" && detailIndexRef.current !== null) {
        event.preventDefault();
        closeProject();
        return;
      }

      if (
        (event.key === "ArrowLeft" || event.key === "ArrowRight") &&
        (detailIndexRef.current !== null || viewRef.current === "card") &&
        !target?.closest("input, textarea, select, [contenteditable='true']")
      ) {
        event.preventDefault();
        navigateProject(event.key === "ArrowRight" ? 1 : -1);
        return;
      }

      if (event.key !== "Tab" || detailIndexRef.current === null || !detailRef.current) return;
      const focusable = Array.from(
        detailRef.current.querySelectorAll<HTMLElement>(
          "button:not(:disabled), a[href], [tabindex]:not([tabindex='-1'])",
        ),
      ).filter((element) => element.offsetParent !== null);
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [closeProject, navigateProject]);

  useEffect(() => {
    const stage = entriesRef.current;
    if (!stage || view !== "card" || detailIndex !== null) return;
    let lastWheelAt = 0;
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) < 24 || Date.now() - lastWheelAt < 650) return;
      event.preventDefault();
      lastWheelAt = Date.now();
      navigateProject(event.deltaY > 0 ? 1 : -1);
    };
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, [detailIndex, navigateProject, view]);

  const moveCursor = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (
      event.pointerType !== "mouse" ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      prefersReducedMotion() ||
      !cursorRef.current
    )
      return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
    const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--project-tilt-x", `${-vertical * 2.5}deg`);
    event.currentTarget.style.setProperty("--project-tilt-y", `${horizontal * 2.5}deg`);
    cursorRef.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
    cursorRef.current.dataset.visible = "true";
  };

  const hideCursor = (event: React.PointerEvent<HTMLButtonElement>) => {
    event.currentTarget.style.setProperty("--project-tilt-x", "0deg");
    event.currentTarget.style.setProperty("--project-tilt-y", "0deg");
    if (cursorRef.current) cursorRef.current.dataset.visible = "false";
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "touch") return;
    touchStartRef.current = { x: event.clientX, y: event.clientY };
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (event.pointerType !== "touch" || !start) return;
    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY)) {
      navigateProject(deltaX < 0 ? 1 : -1);
    }
  };

  const currentProject = projects[activeIndex];
  return (
    <section
      id="projects"
      className="projects-experience"
      data-view={view}
      data-detail-state={isDetailOpen ? (isClosing ? "closing" : "open") : "closed"}
      aria-labelledby="projects-heading"
    >
      <div
        ref={catalogRef}
        className="projects-experience__catalog"
        aria-hidden={isDetailOpen}
        inert={isDetailOpen}
      >
        <div className="projects-experience__inner">
          <header className="projects-experience__masthead">
            <a className="projects-experience__brand" href="#about" aria-label="Yashwanth A M home">
              <img src={publicAsset("/white-winged-geometric-emblem.png")} alt="" />
              <span>Yashwanth A M</span>
            </a>
            <p className="projects-experience__mode">
              {view === "catalog" ? "CATALOG VIEW" : "CARD VIEW"}
            </p>
            <button
              type="button"
              className="projects-experience__switch"
              aria-pressed={view === "card"}
              onClick={switchView}
            >
              Switch view
              {view === "catalog" ? <ArrowRight size={16} /> : <ArrowLeft size={16} />}
            </button>
          </header>

          <div className="projects-experience__intro">
            <p className="projects-experience__eyebrow">Selected work · {projectCount} projects</p>
            <h2 id="projects-heading">Selected work, end to end.</h2>
            <p>Explore a few things I&apos;ve been building.</p>
          </div>

          <div
            ref={entriesRef}
            className="projects-experience__entries"
            role={view === "card" ? "region" : undefined}
            aria-label={view === "card" ? "Project browser" : undefined}
            aria-roledescription={view === "card" ? "carousel" : undefined}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
          >
            {projects.map((project, index) => {
              const isActive = index === activeIndex;
              return (
                <article
                  key={project.id}
                  ref={(node) => setEntryRef(project.id, node)}
                  className="projects-experience__entry"
                  data-active={isActive}
                  data-project-id={project.id}
                  aria-hidden={view === "card" && !isActive}
                  inert={view === "card" && !isActive}
                  aria-roledescription={view === "card" ? "slide" : undefined}
                  aria-label={
                    view === "card"
                      ? `${project.title}, ${projectNumber(index)} of ${projectTotal}`
                      : undefined
                  }
                >
                  <div className="projects-experience__copy">
                    <p className="projects-experience__number" data-project-reveal>
                      {projectNumber(index)} <span>/ {projectTotal}</span>
                    </p>
                    <h3 data-project-reveal>
                      <button
                        type="button"
                        data-project-title
                        data-flip-id={`project-title-${project.id}`}
                        onClick={(event) => openProject(index, event.currentTarget)}
                      >
                        {project.title}
                      </button>
                    </h3>
                    <p className="projects-experience__tagline" data-project-reveal>
                      {project.tagline}
                    </p>
                    <ul className="projects-experience__notes" data-project-reveal>
                      {project.points
                        .slice(0, view === "card" ? project.points.length : 2)
                        .map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                    </ul>
                    <div className="projects-experience__tech" data-project-reveal>
                      {project.stack.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>
                    <button
                      type="button"
                      className="projects-experience__open"
                      data-project-reveal
                      onClick={(event) => openProject(index, event.currentTarget)}
                    >
                      Explore project <ArrowUpRight size={17} aria-hidden="true" />
                    </button>
                  </div>

                  <button
                    type="button"
                    className="projects-experience__visual-button"
                    data-project-visual
                    data-project-reveal
                    data-flip-id={`project-visual-${project.id}`}
                    aria-label={`Open ${project.title} project details`}
                    onClick={(event) => openProject(index, event.currentTarget)}
                    onPointerMove={moveCursor}
                    onPointerEnter={moveCursor}
                    onPointerLeave={hideCursor}
                    onFocus={hideCursor}
                    onBlur={hideCursor}
                  >
                    <span className="projects-experience__visual-index" aria-hidden="true">
                      {projectNumber(index)}
                    </span>
                    <ProjectPreview project={project} />
                    <span className="projects-experience__visual-arrow" aria-hidden="true">
                      <ArrowUpRight size={22} />
                    </span>
                  </button>
                </article>
              );
            })}
          </div>

          {view === "card" && (
            <div className="projects-experience__controls" aria-label="Project navigation">
              <button
                type="button"
                aria-label="Previous project"
                onClick={() => navigateProject(-1)}
              >
                <ArrowLeft size={18} />
              </button>
              <p aria-live="polite">
                {projectNumber(activeIndex)} <span>/ {projectTotal}</span>
              </p>
              <div
                className="projects-experience__progress"
                role="progressbar"
                aria-label="Project browsing progress"
                aria-valuemin={1}
                aria-valuemax={projectCount}
                aria-valuenow={activeIndex + 1}
              >
                <span style={{ width: `${((activeIndex + 1) / projectCount) * 100}%` }} />
              </div>
              <button type="button" aria-label="Next project" onClick={() => navigateProject(1)}>
                <ArrowRight size={18} />
              </button>
            </div>
          )}

          <footer className="projects-experience__footer">
            <span>Yashwanth A M</span>
            <span>
              {view === "catalog" ? "Scroll to explore" : "Swipe or use arrows to browse"}
            </span>
          </footer>
        </div>
      </div>

      {isDetailOpen && (
        <div
          ref={detailRef}
          className="projects-experience__detail"
          data-closing={isClosing}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-detail-title"
        >
          <div className="projects-experience__detail-backdrop" />
          <div className="projects-experience__detail-inner">
            <header className="projects-experience__detail-nav">
              <p>
                {projectNumber(activeIndex)} <span>/ {projectTotal}</span>
              </p>
              <div className="projects-experience__detail-actions">
                <button
                  type="button"
                  aria-label="Previous project"
                  onClick={() => navigateProject(-1)}
                  disabled={isClosing}
                >
                  <ArrowLeft size={18} />
                </button>
                <button
                  type="button"
                  aria-label="Next project"
                  onClick={() => navigateProject(1)}
                  disabled={isClosing}
                >
                  <ArrowRight size={18} />
                </button>
                <button
                  ref={closeButtonRef}
                  type="button"
                  className="projects-experience__close"
                  onClick={closeProject}
                  disabled={isClosing}
                >
                  <span>Close</span>
                  <X size={19} aria-hidden="true" />
                </button>
              </div>
            </header>
            <div
              className="projects-experience__detail-progress"
              role="progressbar"
              aria-label="Project browsing progress"
              aria-valuemin={1}
              aria-valuemax={projectCount}
              aria-valuenow={activeIndex + 1}
            >
              <span style={{ width: `${((activeIndex + 1) / projectCount) * 100}%` }} />
            </div>

            <div className="projects-experience__detail-content">
              <div className="projects-experience__detail-heading">
                <p data-detail-reveal>PROJECT {projectNumber(detailIndex)}</p>
                <h2
                  id="project-detail-title"
                  ref={detailTitleRef}
                  data-project-title
                  data-flip-id={`project-title-${currentProject.id}`}
                >
                  {currentProject.title}
                </h2>
                <p data-detail-reveal>{currentProject.tagline}</p>
              </div>

              <figure
                ref={detailVisualRef}
                className="projects-experience__detail-visual"
                data-project-visual
                data-flip-id={`project-visual-${currentProject.id}`}
                aria-label={`${currentProject.title} project preview`}
              >
                <ProjectPreview project={currentProject} />
              </figure>

              <div className="projects-experience__detail-grid">
                <section data-detail-reveal>
                  <p className="projects-experience__detail-label">TECHNOLOGIES</p>
                  <div className="projects-experience__tech">
                    {currentProject.stack.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                </section>
                <section data-detail-reveal>
                  <p className="projects-experience__detail-label">PROJECT NOTES</p>
                  <ol className="projects-experience__detail-notes">
                    {currentProject.points.map((point, index) => (
                      <li key={point}>
                        <span>{String(index + 1).padStart(2, "0")}</span>
                        <p>{point}</p>
                      </li>
                    ))}
                  </ol>
                </section>
              </div>

              <ProjectLinks project={currentProject} />
            </div>
          </div>
        </div>
      )}

      <span ref={cursorRef} className="projects-experience__cursor" aria-hidden="true">
        VIEW
      </span>
      <span className="sr-only" aria-live="polite">
        {view === "card"
          ? `${currentProject.title}, project ${projectNumber(activeIndex)} of ${projectTotal}`
          : ""}
      </span>
    </section>
  );
}
