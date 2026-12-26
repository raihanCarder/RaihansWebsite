import { Link } from "react-router";
import { BackLink } from "./Controls";
import { ContactIcon } from "./ContactIcon";
import { FolderArt, Trophy } from "./PixelArt";
import { projects, type Project } from "./projects";

export function Directory({ onScroll }: { onScroll: (top: number) => void }) {
  return (
    <>
      <header className="topline">
        <BackLink />
        <h1>{projects.length} projects</h1>
      </header>
      <div
        className="grid scroll-area"
        onScroll={(event) => onScroll(event.currentTarget.scrollTop)}
      >
        {projects.map(({ slug, title, summary, award }) => (
          <Link
            key={slug}
            className="folder"
            id={slug}
            to={"/projects/" + slug}
            aria-labelledby={slug + "-title"}
            aria-describedby={slug + "-summary"}
          >
            <FolderArt slug={slug} />
            <h2 id={slug + "-title"}>{title}</h2>
            <div id={slug + "-summary"}>
              <p>{summary}</p>
              {award && (
                <span className="prize">
                  <Trophy />
                  {award}
                </span>
              )}
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}

export function Detail({ project }: { project?: Project }) {
  return (
    <>
      <header className="topline">
        <BackLink to="/projects" />
        <span>{project?.timeline}</span>
      </header>
      <article className="scroll-area project-page" key={project?.slug}>
        {!project ? (
          <>
            <h1 id="project-title" tabIndex={-1}>
              Project not found
            </h1>
            <Link className="home-link" to="/">
              Home
            </Link>
          </>
        ) : (
          <>
            <div className="overview">
              <div>
                <FolderArt slug={project.slug} />
                <h1 tabIndex={-1} id="project-title">
                  {project.title}
                </h1>
                <p className="category">{project.category}</p>
                <p>{project.summary}</p>
                <div className="links" data-row="">
                  {project.links.map(({ label, href }) => (
                    <a key={label} target="_blank" rel="noreferrer" href={href}>
                      <ContactIcon label={label} />
                      {label}
                    </a>
                  ))}
                </div>
              </div>
              <img
                className="preview"
                src={project.image}
                width={project.width}
                height={project.height}
                alt={project.title + " preview"}
              />
            </div>
            <div className="details">
              {project.awardName && (
                <p className="award">
                  <strong>
                    <Trophy /> Award
                  </strong>{" "}
                  {project.awardName}
                </p>
              )}
              <h2>
                <span aria-hidden="true">❯ </span>Tech stack
              </h2>
              <p className="stack">{project.skills.join(" · ")}</p>
              <p className="description">{project.description}</p>
              <p className="metadata">
                Type: {project.type} · Status: {project.status}
              </p>
            </div>
          </>
        )}
      </article>
    </>
  );
}
