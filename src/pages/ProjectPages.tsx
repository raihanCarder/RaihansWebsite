import { Link } from "react-router";
import { BackLink } from "../components/Controls";
import { ContactIcon } from "../components/ContactIcon";
import { FolderArt, Trophy } from "../components/PixelArt";
import { projectFolders, type Project, type ProjectFolder } from "../data/projects";

export function Directory({
  folder,
  onScroll,
}: {
  folder?: ProjectFolder;
  onScroll: (top: number) => void;
}) {
  const items = folder ? folder.entries : projectFolders;
  return (
    <>
      <header className="topline">
        <BackLink to={folder ? "/projects" : "/"} />
        <h1>
          <span className="sr-only">{folder?.title ?? "Projects"}, </span>
          {folder?.summary ?? items.length + " folders"}
        </h1>
      </header>
      <div
        className={folder ? "grid scroll-area" : "grid scroll-area folder-groups"}
        onScroll={(event) => onScroll(event.currentTarget.scrollTop)}
      >
        {items.map((item) => {
          const { slug, title, path, summary } = item;
          const award = "award" in item && item.award;
          return (
            <div className="folder-card" key={slug}>
              <Link
                className="folder"
                id={slug}
                to={path}
                aria-describedby={slug + "-summary"}
                onFocus={(event) =>
                  event.currentTarget.parentElement?.scrollIntoView({ block: "nearest" })
                }
              >
                <FolderArt slug={slug} />
                <h2>{title}</h2>
              </Link>
              <div id={slug + "-summary"}>
                <p>{summary}</p>
                {award && (
                  <span className="prize">
                    <Trophy />
                    {award}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

export function Detail({ project, parent }: { project?: Project; parent: string }) {
  return (
    <>
      <header className="topline">
        <BackLink to={parent} />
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
                fetchPriority="high"
                src={project.image}
                width={project.width}
                height={project.height}
                alt={project.imageAlt}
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
            </div>
          </>
        )}
      </article>
    </>
  );
}
