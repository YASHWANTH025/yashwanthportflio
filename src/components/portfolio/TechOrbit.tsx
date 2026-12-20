import { useCallback, useEffect, useId, useRef, useState } from "react";
import { publicAsset } from "@/lib/public-asset";
import { orbitRings, orbitTechnologies, topTechRows } from "./techData";
import type { OrbitTechnology } from "./techData";
import { TechIcon } from "./TechIcon";
import "./TechOrbit.css";

const viewBoxWidth = 840;
const viewBoxHeight = 683;

function getOrbitPosition(technology: OrbitTechnology, elapsed: number) {
  const ring = orbitRings[technology.ring ?? 0];
  const angle =
    ((technology.startAngle ?? 0) * Math.PI) / 180 +
    (technology.direction ?? 1) * ring.speed * elapsed;
  const rotation = (ring.rotation * Math.PI) / 180;
  const localX = ring.rx * Math.cos(angle);
  const localY = ring.ry * Math.sin(angle);

  return {
    x: ring.cx + localX * Math.cos(rotation) - localY * Math.sin(rotation),
    y: ring.cy + localX * Math.sin(rotation) + localY * Math.cos(rotation),
    depth: (Math.sin(angle) + 1) / 2,
  };
}

export function TechOrbit() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const buttonRefs = useRef(new Map<string, HTMLButtonElement>());
  const [selected, setSelected] = useState<OrbitTechnology | null>(null);
  const gradientId = `skill-orbit-glow-${useId().replace(/:/g, "")}`;

  const setButtonRef = useCallback((id: string, node: HTMLButtonElement | null) => {
    if (node) buttonRefs.current.set(id, node);
    else buttonRefs.current.delete(id);
  }, []);

  const onSelect = useCallback((technology: OrbitTechnology) => {
    setSelected(technology);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let stageWidth = stage.getBoundingClientRect().width;
    let elapsedBeforeRun = 0;
    let runStartedAt = 0;
    let frame = 0;
    let isVisible = false;
    let isHovered = false;
    let isRunning = false;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const elapsedAt = (now: number) => elapsedBeforeRun + (isRunning ? now - runStartedAt : 0);

    const renderIcons = (elapsed: number) => {
      const scale = stageWidth / viewBoxWidth;
      if (scale <= 0) return;

      for (const technology of orbitTechnologies) {
        const button = buttonRefs.current.get(technology.id);
        if (!button) continue;

        const { x, y, depth } = getOrbitPosition(technology, elapsed);
        const depthScale = 0.8 + depth * 0.4;
        button.style.transform =
          `translate3d(${x * scale}px, ${y * scale}px, 0) ` +
          `translate(-50%, -50%) scale(${depthScale})`;
        button.style.opacity = `${0.45 + depth * 0.55}`;
        button.style.zIndex = `${Math.round(1 + depth * 10)}`;
      }
    };

    const animate = (now: number) => {
      frame = 0;
      if (!isRunning) return;
      renderIcons(elapsedAt(now));
      frame = window.requestAnimationFrame(animate);
    };

    const start = () => {
      if (isRunning || !isVisible || isHovered || document.hidden || reducedMotion.matches) return;
      isRunning = true;
      runStartedAt = window.performance.now();
      frame = window.requestAnimationFrame(animate);
    };

    const pause = () => {
      if (!isRunning) return;
      elapsedBeforeRun += window.performance.now() - runStartedAt;
      isRunning = false;
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      renderIcons(elapsedBeforeRun);
    };

    const onPointerEnter = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      isHovered = true;
      pause();
    };
    const onPointerLeave = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      isHovered = false;
      start();
    };
    const onVisibilityChange = () => (document.hidden ? pause() : start());
    const onMotionChange = () => (reducedMotion.matches ? pause() : start());

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible) start();
        else pause();
      },
      { threshold: 0.01 },
    );
    const resizeObserver = new ResizeObserver(([entry]) => {
      stageWidth = entry?.contentRect.width ?? stage.getBoundingClientRect().width;
      renderIcons(elapsedAt(window.performance.now()));
    });

    renderIcons(0);
    intersectionObserver.observe(stage);
    resizeObserver.observe(stage);
    stage.addEventListener("pointerenter", onPointerEnter);
    stage.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibilityChange);
    reducedMotion.addEventListener("change", onMotionChange);

    return () => {
      pause();
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      stage.removeEventListener("pointerenter", onPointerEnter);
      stage.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reducedMotion.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <div className="skills-orbit" aria-labelledby="skills-title">
      <div
        ref={stageRef}
        className="skills-orbit__stage"
        role="group"
        aria-label="Technology orbit. Select a technology to display its name."
      >
        <h2 id="skills-title" className="skills-orbit__heading">
          I&apos;m currently looking to join a <span>cross-functional team</span>
        </h2>
        <p className="skills-orbit__subtitle">
          that values improving people&apos;s lives through accessible design
        </p>
        <svg
          className="skills-orbit__svg"
          viewBox="0 0 840 683"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id={gradientId}>
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.2" />
              <stop offset="48%" stopColor="#dfe4ec" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
            <filter id={`${gradientId}-blur`} x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="24" />
            </filter>
            <filter id={`${gradientId}-rim-glow`} x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="5" />
            </filter>
            <linearGradient id={`${gradientId}-ring`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.04" />
              <stop offset="48%" stopColor="#ffffff" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.38" />
            </linearGradient>
          </defs>

          <ellipse
            cx="400"
            cy="470"
            rx="300"
            ry="210"
            fill={`url(#${gradientId})`}
            filter={`url(#${gradientId}-blur)`}
          />

          {topTechRows[1]?.map((technology) => (
            <path
              key={technology.id}
              d={`M ${technology.x} 246 C ${technology.x} 316, 400 354, 400 440`}
              fill="none"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="1"
            />
          ))}

          <ellipse
            cx="400"
            cy="470"
            rx="118"
            ry="100"
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1"
          />

          {orbitRings.map((ring) => (
            <g key={ring.id} transform={`rotate(${ring.rotation} ${ring.cx} ${ring.cy})`}>
              <ellipse
                cx={ring.cx}
                cy={ring.cy}
                rx={ring.rx}
                ry={ring.ry}
                className="skills-orbit__ring"
                fill="none"
                stroke={`url(#${gradientId}-ring)`}
                strokeWidth="1"
              />
            </g>
          ))}

          <circle
            cx="400"
            cy="470"
            r="70"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.55"
            strokeWidth="2"
            filter={`url(#${gradientId}-rim-glow)`}
          />
          <circle
            cx="400"
            cy="470"
            r="70"
            fill="#0f1218"
            stroke="rgba(255,255,255,0.3)"
            strokeWidth="1"
          />
          <image
            href={publicAsset("/white-winged-geometric-emblem.png")}
            x="356"
            y="426"
            width="88"
            height="88"
            preserveAspectRatio="xMidYMid meet"
          />
        </svg>

        {selected && (
          <p className="skills-orbit__selection" role="status">
            {selected.name}
          </p>
        )}

        {topTechRows.flat().map((technology) => (
          <TechIcon
            key={technology.id}
            technology={technology}
            selected={selected?.id === technology.id}
            className="skills-orbit__top-button"
            positionStyle={{
              left: `${((technology.x ?? 0) / viewBoxWidth) * 100}%`,
              top: `${((technology.y ?? 0) / viewBoxHeight) * 100}%`,
            }}
            iconSize={26}
            onSelect={onSelect}
          />
        ))}

        {orbitTechnologies.map((technology) => (
          <TechIcon
            key={technology.id}
            technology={technology}
            selected={selected?.id === technology.id}
            className="skills-orbit__moving-button"
            iconSize={14}
            setButtonRef={setButtonRef}
            onSelect={onSelect}
          />
        ))}
      </div>
    </div>
  );
}
