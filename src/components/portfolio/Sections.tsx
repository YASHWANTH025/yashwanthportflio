import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Award, GraduationCap, Mail, MapPin, Phone, Trophy } from "lucide-react";
import { Reveal } from "./Reveal";
import {
  achievements,
  certifications,
  education,
  experience,
  profile,
  projects,
} from "@/lib/resume";
import { publicAsset } from "@/lib/public-asset";
import { TechOrbit } from "./TechOrbit";
import { ProjectsExperience } from "./ProjectsExperience";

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

export function Projects() {
  return <ProjectsExperience />;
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
    <section id="skills" className="scroll-mt-3 px-5 py-16 md:py-20" aria-labelledby="skills-title">
      <div className="mx-auto max-w-[1100px]">
        <TechOrbit />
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
