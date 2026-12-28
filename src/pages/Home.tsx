import { useLayoutEffect, useRef, useState } from "react";
import {
  BriefcaseBusiness,
  CodeXml,
  Folder,
  GraduationCap,
  Mountain,
  type LucideIcon,
} from "lucide-react";
import { Link } from "react-router";
import { BackLink } from "../components/Controls";
import { HobbyGallery } from "../components/HobbyGallery";
import { ContactIcon } from "../components/ContactIcon";
import { contacts, skills, type ProfilePage } from "../data/content";
import { projectFolders, projects } from "../data/projects";
import portrait from "../assets/portrait.txt?raw";
import rocket from "../../specs/assets/logos/rocket-logo.jpeg";
import uoft from "../../specs/assets/logos/uoft.ico";

function Organization({ education, detail = false }: { education: boolean; detail?: boolean }) {
  const [failed, setFailed] = useState(false);
  const Fallback = education ? GraduationCap : BriefcaseBusiness;
  const employer = (
    <>
      Rocket Innovation Studio <span className="parent-company">(Rocket Companies)</span>
    </>
  );
  return (
    <div className="org branch">
      {failed ? (
        <Fallback aria-hidden="true" />
      ) : (
        <img
          src={education ? uoft : rocket}
          alt=""
          width="26"
          height="26"
          onError={() => setFailed(true)}
        />
      )}
      <div>
        {education ? (
          "University of Toronto Scarborough"
        ) : !detail ? (
          employer
        ) : (
          <a href="https://www.rocketinnovationstudio.ca/" target="_blank" rel="noreferrer">
            <span>
              {employer}&nbsp;<span aria-hidden="true">↗</span>
            </span>
          </a>
        )}
        <p>
          {education ? (
            <>
              HBSc Computer Science <span className="nowrap">(Co-op)</span>
              {!detail && <span className="nowrap"> · 3rd year</span>}
            </>
          ) : (
            "Software Developer Intern"
          )}
        </p>
      </div>
      <span>{education ? "2024 – Present" : "Sep 2026 – Present"}</span>
    </div>
  );
}

function ResumeLink({ education = false }: { education?: boolean }) {
  const id = education ? "education" : "experience";
  const Icon = education ? GraduationCap : BriefcaseBusiness;
  return (
    <section className="section resume-summary">
      <Link className="section-preview" id={id} to={"/" + id}>
        <h2>
          <Icon className="section-icon" aria-hidden="true" />
          {education ? "Education" : "Experience"}
        </h2>
        <Organization education={education} />
      </Link>
    </section>
  );
}

function SectionContent({ title }: { title: ProfilePage }) {
  switch (title) {
    case "Education":
      return (
        <>
          <p>3rd year · Software Engineering specialization</p>

          <h2>Relevant coursework</h2>
          <ul>
            {[
              "Software design",
              "Software tools and systems",
              "Data structures and algorithms",
              "Programming on the Web",
              "Human-Computer Interaction",
              "Principles of Programming Languages",
              "Introduction to Databases",
            ].map((course) => (
              <li key={course}>{course}</li>
            ))}
          </ul>
        </>
      );
    case "Experience":
      return (
        <>
          <p>
            I worked on the Rocket Pro Digital Experiences team, shipping full-stack features and
            improving performance across three production codebases.
          </p>
          <p>
            I also built and deployed an internal platform that helps employees share project ideas,
            discover what others are working on, and collaborate across teams. I owned the
            development from frontend to infrastructure and built tools to make projects
            discoverable through AI.
          </p>
          <h2>
            <span aria-hidden="true">❯ </span>Tech stack
          </h2>
          <p className="stack">TypeScript · React · Next.js · AWS · MCP</p>
        </>
      );
    case "Skills":
      return (
        <dl>
          {Object.entries(skills).map(([group, list]) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>{list}</dd>
            </div>
          ))}
        </dl>
      );
    case "Hobbies":
      return <HobbyGallery />;
  }
}

export function SectionPage({ title }: { title: ProfilePage }) {
  const panel = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    // Only the read-only pages need an extra Tab stop when their text overflows.
    if (title !== "Education" && title !== "Skills") return;
    const area = panel.current!;
    const observer = new ResizeObserver(() => {
      if (area.scrollHeight > area.clientHeight) area.tabIndex = 0;
      else area.removeAttribute("tabindex");
    });
    observer.observe(area);
    return () => {
      observer.disconnect();
      area.removeAttribute("tabindex");
    };
  }, [title]);

  return (
    <>
      <header className="topline">
        <BackLink />
      </header>
      <article ref={panel} className="scroll-area section-page" aria-labelledby="section-title">
        <h1 id="section-title" tabIndex={-1}>
          {title}
        </h1>
        {(title === "Education" || title === "Experience") && (
          <Organization education={title === "Education"} detail />
        )}
        <div className="extra">
          <SectionContent title={title} />
        </div>
      </article>
    </>
  );
}

function SectionLink({ title, icon: Icon }: { title: ProfilePage; icon: LucideIcon }) {
  const id = title.toLowerCase();
  return (
    <section className="section">
      <Link className="section-preview" id={id} to={"/" + id}>
        <h2>
          <Icon className="section-icon" aria-hidden="true" />
          {title}
        </h2>
      </Link>
    </section>
  );
}

export default function Home({ showBack }: { showBack: boolean }) {
  return (
    <>
      <div className="profile">
        {showBack && (
          <header className="topline">
            <BackLink />
          </header>
        )}
        <div className="bio">
          <h1 id="intro" tabIndex={-1}>
            Raihan Carder
          </h1>
          <p className="about">
            <span aria-hidden="true">❯ </span>/about
          </p>
          <p>
            I study computer science at UofT and build <span className="nowrap">full-stack,</span>{" "}
            AI and mobile apps in Toronto.
          </p>
          <div className="links" data-row="">
            {contacts.map(({ label, href, download }) => (
              <a
                key={label}
                id={label === "Email" ? "email" : undefined}
                href={href}
                download={download}
                target={href.startsWith("https:") ? "_blank" : undefined}
                rel="noreferrer"
              >
                <ContactIcon label={label} />
                {label}
              </a>
            ))}
          </div>
        </div>
        <div className="portrait" aria-hidden="true">
          <svg viewBox="0 0 840 730" fill="currentColor">
            {portrait
              .trimEnd()
              .split("\n")
              .map((line, i) => (
                <text key={i} x="0" y={12 + i * 13.45}>
                  {line}
                </text>
              ))}
          </svg>
        </div>
      </div>
      <div className="sections">
        <ResumeLink education />
        <ResumeLink />
        <section className="section">
          <Link className="section-preview" id="projects" to="/projects">
            <h2>
              <Folder className="section-icon" aria-hidden="true" />
              Projects <span className="count">({projects.length})</span>
            </h2>
            <div className="branch samples">
              {projectFolders.map((folder) => folder.title).join("  ·  ")}
            </div>
          </Link>
        </section>
        <SectionLink title="Skills" icon={CodeXml} />
        <SectionLink title="Hobbies" icon={Mountain} />
      </div>
    </>
  );
}
