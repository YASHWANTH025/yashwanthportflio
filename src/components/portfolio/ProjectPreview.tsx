import type { Project } from "@/lib/resume";

export function ProjectPreview({ project }: { project: Project }) {
  return (
    <div className={`projects-preview projects-preview--${project.id}`} aria-hidden="true">
      <div className="projects-preview__bar">
        <span className="projects-preview__window-dots">
          <i />
          <i />
          <i />
        </span>
        <span>{project.title}</span>
        <span className="projects-preview__bar-label">PREVIEW</span>
      </div>
      <div className="projects-preview__body">
        <header className="projects-preview__header">
          <p>PROJECT OVERVIEW</p>
          <h3>{project.title}</h3>
          <span>{project.tagline}</span>
        </header>
        <div className="projects-preview__content">
          <ul className="projects-preview__points">
            {project.points.slice(0, 3).map((point, index) => (
              <li key={point}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{point}</p>
              </li>
            ))}
          </ul>
          <div className="projects-preview__stack">
            <p>TECH STACK</p>
            <div>
              {project.stack.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
