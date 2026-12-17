import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Award,
  Github,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Trophy,
} from "lucide-react";
import { Reveal } from "./Reveal";
import {
  achievements,
  certifications,
  education,
  experience,
  profile,
  projects,
  skills,
} from "@/lib/resume";
import { cn } from "@/lib/utils";
import { publicAsset } from "@/lib/public-asset";

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="mb-4 text-sm font-medium uppercase tracking-[0.18em] text-accent">{children}</p>
  );
}
function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-gradient text-[clamp(2rem,4.5vw,3.5rem)] font-normal leading-[1.08] tracking-[-0.02em]">
      {children}
    </h2>
  );
}

export function About() {
  return (
    <section
      id="about"
      className="relative bg-background px-5 py-20 text-center sm:px-6 md:py-24 lg:px-8"
    >
      <div className="mx-auto w-full max-w-[1100px]">
        <Reveal>
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.18em] text-accent">About</p>
          <h2 className="mx-auto max-w-[1000px] text-gradient text-[clamp(2.5rem,5vw,4rem)] font-normal leading-[1.08] tracking-[-0.02em] md:text-[clamp(3.5rem,5vw,4rem)]">
            I build products that explain themselves.
          </h2>
          <p className="mx-auto mt-6 max-w-[750px] text-[clamp(1.1875rem,1.5vw,1.3125rem)] leading-[1.65] text-muted-foreground">
            {profile.summary}
          </p>
          <dl className="mx-auto mt-10 grid max-w-[720px] grid-cols-1 gap-3 text-left sm:grid-cols-3">
            {[
              { value: `${projects.length}`, label: "Built projects" },
              { value: `${certifications.length}`, label: "Certifications" },
              { value: education.cgpa, label: "B.Tech CGPA" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-border bg-card-grad px-5 py-5"
              >
                <dt className="text-sm text-muted-foreground">{item.label}</dt>
                <dd className="mt-1 text-3xl font-medium text-foreground">{item.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

function ProjectVisual({ id }: { id: string }) {
  if (id === "insight")
    return (
      <div className="mx-auto w-[190px] rounded-[28px] border border-border bg-background p-3 shadow-card">
        <div className="rounded-2xl bg-surface p-3">
          <p className="text-xs text-muted-foreground">This month</p>
          <p className="text-2xl font-light">₹12,480</p>
          <div className="mt-3 flex h-16 items-end gap-1.5">
            {[40, 65, 35, 80, 55, 90].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-sm bg-foreground/70"
                style={{ height: `${h}%`, opacity: 0.35 + i * 0.1 }}
              />
            ))}
          </div>
          <div className="mt-3 space-y-2">
            {["Morning run", "Read 20 min"].map((t, i) => (
              <div
                key={t}
                className="flex items-center justify-between rounded-lg bg-secondary px-3 py-2 text-xs"
              >
                {t} <span className="text-accent">🔥 {7 - i * 3}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  if (id === "portal")
    return (
      <div className="rounded-xl border border-border bg-background p-4 shadow-card">
        <div className="mb-3 flex items-center justify-between text-xs text-muted-foreground">
          <span>Department reports</span>
          <span className="rounded bg-secondary px-2 py-0.5">Export PDF</span>
        </div>
        {["Computer Science", "Information Tech", "Mechanical", "Civil"].map((d, i) => (
          <div key={d} className="flex items-center gap-3 border-t border-border py-2.5 text-sm">
            <span className="flex-1">{d}</span>
            <div className="h-1.5 w-24 overflow-hidden rounded-full bg-secondary">
              <div className="h-full bg-foreground/70" style={{ width: `${90 - i * 18}%` }} />
            </div>
          </div>
        ))}
      </div>
    );
  if (id === "studyquest")
    return (
      <div className="rounded-xl border border-border bg-background p-4 shadow-card">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs text-muted-foreground">StudyQuest</p>
            <p className="mt-1 text-lg">Your learning dashboard</p>
          </div>
          <span className="rounded-full bg-secondary px-3 py-1 text-xs text-accent">Today</span>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-lg bg-surface p-3">
            <p className="text-xs text-muted-foreground">Quiz progress</p>
            <p className="mt-1 text-xl">8 / 10</p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary">
              <div className="h-full w-4/5 rounded-full bg-foreground/70" />
            </div>
          </div>
          <div className="rounded-lg bg-surface p-3">
            <p className="text-xs text-muted-foreground">Study streak</p>
            <p className="mt-1 text-xl">7 days</p>
          </div>
        </div>
        <div className="mt-3 rounded-lg bg-surface p-3">
          <p className="text-xs text-muted-foreground">Continue learning</p>
          <p className="mt-1 text-sm">JavaScript · Exam prep</p>
        </div>
      </div>
    );
  return (
    <div className="rounded-xl border border-border bg-background p-4 shadow-card">
      <p className="text-xs text-muted-foreground">Resume vs. role</p>
      <div className="mt-3 flex items-center gap-4">
        <div
          className="relative grid h-20 w-20 place-items-center rounded-full"
          style={{
            background: "conic-gradient(var(--foreground) 0 78%, var(--secondary) 78% 100%)",
          }}
        >
          <div className="grid h-16 w-16 place-items-center rounded-full bg-background text-xl font-light">
            78
          </div>
        </div>
        <div className="space-y-1.5 text-xs text-muted-foreground">
          <p>✓ 12 matched skills</p>
          <p>• 3 missing keywords</p>
          <p>• 4 recommendations</p>
        </div>
      </div>
    </div>
  );
}

function ProjectBlock({
  p,
  index,
  total,
}: {
  p: (typeof projects)[number];
  index: number;
  total: number;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const storyMotionRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compactLayout = window.matchMedia("(max-width: 767px)");
    let frame = 0;
    const updateStoryMotion = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const visual = storyMotionRef.current;
        if (!visual) return;
        if (reducedMotion.matches || compactLayout.matches) {
          visual.style.removeProperty("--project-scroll-y");
          visual.style.removeProperty("--project-scroll-scale");
          visual.removeAttribute("data-story-active");
          return;
        }

        const bounds = el.getBoundingClientRect();
        const inView = bounds.bottom > 0 && bounds.top < window.innerHeight;
        visual.toggleAttribute("data-story-active", inView);
        const range = window.innerHeight + bounds.height;
        const progress = Math.min(1, Math.max(0, (window.innerHeight - bounds.top) / range));
        const arc = Math.sin(progress * Math.PI);
        visual.style.setProperty("--project-scroll-y", `${-arc * 18}px`);
        visual.style.setProperty("--project-scroll-scale", `${1 + arc * 0.025}`);
      });
    };

    window.addEventListener("scroll", updateStoryMotion, { passive: true });
    window.addEventListener("resize", updateStoryMotion);
    reducedMotion.addEventListener("change", updateStoryMotion);
    compactLayout.addEventListener("change", updateStoryMotion);
    updateStoryMotion();

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", updateStoryMotion);
      window.removeEventListener("resize", updateStoryMotion);
      reducedMotion.removeEventListener("change", updateStoryMotion);
      compactLayout.removeEventListener("change", updateStoryMotion);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <article
      ref={ref}
      data-visible={visible}
      className={cn(
        "project-block",
        index === 0 ? "pb-20" : "border-t border-border py-20 md:py-24",
      )}
    >
      <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="reveal-fade font-mono text-sm text-muted-foreground" data-visible={visible}>
            0{index + 1} — 0{total}
          </p>
          <h3
            className="project-feature text-gradient mt-4 text-[clamp(2rem,3.2vw,2.5rem)] font-normal leading-[1.1] tracking-[-0.02em]"
            style={{ transitionDelay: "80ms" }}
          >
            {p.title}
          </h3>
          <p
            className="project-feature mt-3 text-base text-muted-foreground"
            style={{ transitionDelay: "150ms" }}
          >
            {p.tagline}
          </p>
          <ol className="mt-9 space-y-4">
            {p.points.map((pt, fi) => (
              <li
                key={pt}
                className="project-feature flex gap-4 text-sm leading-relaxed text-foreground/85"
                style={{ transitionDelay: `${200 + fi * 110}ms` }}
              >
                <span className="mt-0.5 shrink-0 font-mono text-xs text-accent">
                  {String(fi + 1).padStart(2, "0")}
                </span>
                {pt}
              </li>
            ))}
          </ol>
          <div
            className="project-feature mt-9 flex flex-wrap gap-2"
            style={{ transitionDelay: `${200 + p.points.length * 110}ms` }}
          >
            {p.stack.map((s) => (
              <span
                key={s}
                className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
        <div className="project-visual-sticky">
          <div
            className="project-visual rounded-3xl border border-border bg-surface p-6 shadow-card md:p-9"
            onPointerMove={(event) => {
              if (
                event.pointerType !== "mouse" ||
                !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
                window.matchMedia("(prefers-reduced-motion: reduce)").matches
              )
                return;
              const bounds = event.currentTarget.getBoundingClientRect();
              const x = (event.clientX - bounds.left) / bounds.width - 0.5;
              const y = (event.clientY - bounds.top) / bounds.height - 0.5;
              event.currentTarget.style.setProperty("--project-tilt-x", `${-y * 3}deg`);
              event.currentTarget.style.setProperty("--project-tilt-y", `${x * 3}deg`);
            }}
            onPointerLeave={(event) => {
              event.currentTarget.style.setProperty("--project-tilt-x", "0deg");
              event.currentTarget.style.setProperty("--project-tilt-y", "0deg");
            }}
          >
            <div ref={storyMotionRef} className="project-story-motion">
              <div className="project-visual-depth">
                <div className="animate-float">
                  <ProjectVisual id={p.id} />
                </div>
              </div>
            </div>
          </div>
          {(p.liveUrl || p.githubUrl) && (
            <div className="project-feature mt-5 flex flex-wrap items-center justify-center gap-5">
              {p.liveUrl && (
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 text-sm text-foreground/80 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  aria-label={`Open ${p.title} live website in a new tab`}
                >
                  Visit live project <ArrowUpRight size={15} />
                </a>
              )}
              {p.githubUrl && (
                <a
                  href={p.githubUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 text-sm text-foreground/80 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  aria-label={`Open ${p.title} GitHub repository in a new tab`}
                >
                  <Github size={16} /> View GitHub repo <ArrowUpRight size={15} />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

function ProjectsVertical() {
  return (
    <section id="projects" className="bg-background px-5 pt-[72px] pb-20 sm:px-6 md:pb-24 lg:px-8">
      <div className="mx-auto max-w-[1152px]">
        <Reveal className="border-b border-border pb-3">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-accent">
            Projects
          </p>
          <h2 className="text-gradient text-[clamp(2.5rem,5vw,3rem)] font-normal leading-[1.1] tracking-[-0.02em]">
            Selected work, end to end.
          </h2>
        </Reveal>
        <div className="mt-[104px]">
          {projects.map((p, i) => (
            <ProjectBlock key={p.id} p={p} index={i} total={projects.length} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Projects() {
  return <ProjectsVertical />;
}

export function Experience() {
  return (
    <section id="experience" className="px-5 py-28 md:py-36">
      <div className="mx-auto grid max-w-[1280px] gap-14 lg:grid-cols-[1fr_1.4fr]">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <Eyebrow>Experience</Eyebrow>
          <H2>Learning by building.</H2>
          <div className="mt-10 rounded-2xl border border-border bg-card-grad p-6">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <GraduationCap size={16} /> Education
            </div>
            <p className="mt-3 text-lg">{education.degree}</p>
            <p className="mt-1 text-sm text-muted-foreground">{education.school}</p>
            <p className="mt-3 font-mono text-xs text-muted-foreground">
              {education.period} · CGPA {education.cgpa}
            </p>
          </div>
        </Reveal>
        <ol className="relative border-l border-border pl-8">
          {experience.map((e, i) => (
            <Reveal as="li" key={e.role} delay={i * 120} className="relative mb-14 last:mb-0">
              <span className="absolute -left-[37px] top-1.5 h-2.5 w-2.5 rounded-full bg-foreground shadow-glow" />
              <p className="font-mono text-xs text-muted-foreground">{e.period}</p>
              <h3 className="mt-2 text-2xl font-normal">{e.role}</h3>
              <p className="text-accent">{e.org}</p>
              <ul className="mt-4 space-y-2">
                {e.points.map((pt) => (
                  <li key={pt} className="leading-relaxed text-muted-foreground">
                    {pt}
                  </li>
                ))}
              </ul>
              {e.certificate && (
                <a
                  href={e.certificate}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`Open ${e.role} certificate PDF in a new tab`}
                  className="mt-4 inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  View participation certificate <ArrowUpRight size={14} />
                </a>
              )}
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="px-5 py-28 md:py-36" aria-labelledby="skills-title">
      <div className="mx-auto max-w-[1200px]">
        <Reveal className="skills-heading mb-16 max-w-[960px] md:mb-20">
          <p className="skills-heading__number mb-6 font-medium uppercase text-accent">
            04 / Skills
          </p>
          <h2 id="skills-title" className="skills-heading__title text-foreground">
            A toolkit across the stack.
          </h2>
        </Reveal>
        <ol className="skills-list list-none p-0">
          {skills.map((g, i) => (
            <Reveal as="li" key={g.group} delay={i * 100} className="skills-row">
              <h3 className="skills-row__label text-accent">{g.group}</h3>
              <p className="skills-row__technologies">
                {g.items.map((skill, si) => (
                  <span
                    key={skill}
                    className="skill-chip"
                    style={{ transitionDelay: `${180 + si * 45}ms` }}
                  >
                    {skill}
                    {si < g.items.length - 1 && (
                      <span className="skills-row__separator" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </p>
            </Reveal>
          ))}
        </ol>
        <div className="skills-related mx-auto mt-12 flex w-full max-w-[950px] flex-col gap-7">
          <Reveal className="skills-related__reveal w-full">
            <Link
              to="/certifications"
              className="skills-related__card flex min-h-[250px] w-full flex-col items-center justify-center rounded-[28px] border p-6 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-8"
            >
              <Award size={24} strokeWidth={1.7} className="text-muted-foreground" />
              <p className="mt-3 text-base text-muted-foreground">Certifications</p>
              <p className="mt-4 text-[clamp(1.375rem,2.4vw,1.75rem)] font-medium leading-tight text-foreground">
                {certifications.length} Industry Certifications
              </p>
              <p className="mt-3 max-w-[680px] text-base leading-relaxed text-muted-foreground">
                Oracle, Google, IBM, Microsoft, Coursera and NPTEL — Explore my professional
                certifications.
              </p>
            </Link>
          </Reveal>
          <Reveal className="skills-related__reveal w-full" delay={200}>
            <Link
              to="/achievements"
              className="skills-related__card flex min-h-[250px] w-full flex-col items-center justify-center rounded-[28px] border p-6 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-8"
            >
              <Trophy size={24} strokeWidth={1.7} className="text-muted-foreground" />
              <p className="mt-3 text-base text-muted-foreground">Achievements</p>
              <p className="mt-4 text-[clamp(1.375rem,2.4vw,1.75rem)] font-medium leading-tight text-foreground">
                {achievements.length} Honours &amp; Activities
              </p>
              <p className="mt-3 max-w-[680px] text-base leading-relaxed text-muted-foreground">
                Competitions and training milestones from campus life.
              </p>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="relative isolate overflow-hidden px-5 py-32 md:py-44">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[78%] -z-10 aspect-square w-[160vmax] -translate-x-1/2 rotate-90 rounded-full bg-planet"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[300px] w-[700px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-glow/10 blur-[120px]"
      />
      <Reveal className="mx-auto max-w-[760px] text-center">
        <h2 className="text-halo text-[clamp(2.2rem,5.5vw,4.5rem)] font-normal leading-[1.05] tracking-[-0.03em]">
          Let's build something together.
        </h2>
        <p className="mx-auto mt-6 max-w-[520px] text-lg text-muted-foreground">
          Open to full-stack, frontend and mobile developer roles.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-[17px] font-medium text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
          >
            <Mail size={18} /> Email me
          </a>
          <a
            href={publicAsset("/YI.pdf")}
            download="Yashwanth-A-M-Resume.pdf"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary/70 px-7 py-3.5 text-[17px] font-medium transition-colors hover:bg-surface-2"
          >
            Download resume <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
          <a
            href={`tel:${profile.phone.replace(/\s/g, "")}`}
            className="inline-flex items-center gap-2 hover:text-foreground"
          >
            <Phone size={14} /> {profile.phone}
          </a>
          <span className="inline-flex items-center gap-2">
            <MapPin size={14} /> {profile.location}
          </span>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border px-5 py-8">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <a href={`mailto:${profile.email}`} className="hover:text-foreground">
          {profile.email}
        </a>
      </div>
    </footer>
  );
}
