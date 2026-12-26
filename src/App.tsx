import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { useLayoutEffect, useRef } from "react";
import { Navigate, useLocation, useNavigate, useNavigationType } from "react-router";
import { actions, resumeLink, profilePage } from "./content";
import { projects } from "./projects";
import { Directory, Detail } from "./ProjectPages";
import { Help, Prompt, Theme, BackLink } from "./Controls";
import { focusControl, useKeyboard } from "./navigation";
import Home, { SectionPage } from "./Home";

type PageState = {
  focus?: string;
  origin?: string;
  opener?: string;
};

function TerminalPath({ path }: { path: string }) {
  const leaf = path.lastIndexOf("/");
  return (
    <div className="terminal-path" aria-hidden="true">
      ~
      {path !== "/" &&
        (leaf > 0 ? (
          <>
            {path.slice(0, leaf)}
            <span>{path.slice(leaf)}</span>
          </>
        ) : (
          path
        ))}
    </div>
  );
}

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const navigation = useNavigationType();
  const path = location.pathname.replace(/\/+$/, "") || "/";
  const state: PageState = location.state ?? {};
  const section = profilePage(path);
  const directory = path === "/projects";
  const detail = path.startsWith("/projects/");
  const utility = path === "/theme" || path === "/help";
  const framed = directory || detail || section || utility;
  const project = projects.find((item) => "/projects/" + item.slug === path);
  const previous = useRef<PageState & { path: string }>({ path: "" });
  const directoryScroll = useRef(0);
  const title = detail
    ? (project?.title ?? "Project not found")
    : actions.find((a) => a.path === path)?.label;
  const origin = state.origin ?? "/";

  useLayoutEffect(() => {
    document.title = title ? title + " | Raihan Carder" : "Raihan Carder | Portfolio";
    const { path: from, origin: backTo, opener } = previous.current;
    previous.current = { path, origin: state.origin, opener: state.opener };
    if (!from && path !== "/contact") return;
    const returning = navigation === "POP";
    const target = returning ? (path === backTo ? opener : undefined) : state.focus;
    if (directory) {
      const slug = projects.find((item) => from === "/projects/" + item.slug)?.slug;
      const grid = document.querySelector<HTMLElement>(".grid");
      if (grid) grid.scrollTop = slug || target ? directoryScroll.current : 0;
      focusControl(
        document.getElementById(target || slug || "") ??
          document.querySelector<HTMLElement>(".folder"),
      );
    } else if (target) {
      if (target === "intro") document.querySelector(".scroll-area")?.scrollTo(0, 0);
      focusControl(document.getElementById(target));
    } else if (detail || section) {
      document.querySelector(".scroll-area")?.scrollTo(0, 0);
      focusControl(document.getElementById(section ? "section-title" : "project-title"));
    } else if (utility) {
      document.querySelector(".scroll-area")?.scrollTo(0, 0);
      // Start Help at the shortcuts, even when commands sit below the fold.
      focusControl(
        document.querySelector<HTMLElement>(
          path === "/help" ? "#back" : ".theme-page [aria-pressed=true]",
        ),
      );
    } else if (path === "/contact") {
      focusControl(document.getElementById("email"));
    } else if (path === "/" && (from === "/projects" || profilePage(from))) {
      focusControl(document.getElementById(from.slice(1)));
    } else {
      document.querySelector(".scroll-area")?.scrollTo(0, 0);
      focusControl(document.getElementById("intro"));
    }
  }, [
    location.key,
    navigation,
    path,
    title,
    section,
    directory,
    detail,
    utility,
    state.focus,
    state.origin,
    state.opener,
  ]);

  function back() {
    if (state.origin) navigate(-1);
    else navigate("/", { state: { focus: "intro" } });
  }

  function up() {
    if (utility) back();
    else if (detail) navigate("/projects");
    else if (path !== "/") navigate("/");
  }

  useKeyboard(up);

  function run(to: string, opener: string) {
    if (to === "/back") return up();
    if (to === "/resume") {
      const link = document.createElement("a");
      link.href = resumeLink.href;
      link.download = resumeLink.download;
      link.click();
      return;
    }
    if (to === "/theme" || to === "/help") {
      if (to !== path) navigate(to, { state: { origin: path, opener } });
      else focusControl(document.getElementById("back"));
    } else if (to === "/home" || to === "/about" || to === "/contact") {
      navigate("/", { state: { focus: to === "/contact" ? "email" : "intro" } });
    } else navigate(to);
  }

  if (path === "/" && location.hash) {
    const legacy: Record<string, string> = {
      school: "/education",
      experience: "/experience",
      contact: "/contact",
      projects: "/projects",
    };
    return <Navigate replace to={legacy[location.hash.slice(1)] ?? "/"} />;
  }
  if (!framed && path !== "/" && path !== "/contact") return <Navigate to="/" replace />;

  return (
    <>
      <main className={directory || detail ? "wide" : ""}>
        {framed ? (
          <div className="terminal framed">
            <TerminalPath path={path} />
            {directory ? (
              <Directory
                onScroll={(top) => {
                  directoryScroll.current = top;
                }}
              />
            ) : section ? (
              <SectionPage title={section} />
            ) : detail ? (
              <Detail project={project} />
            ) : (
              <>
                <header className="topline">
                  <BackLink to={origin} back={back} />
                </header>
                {path === "/theme" ? (
                  <div className="scroll-area">
                    <Theme back={back} />
                  </div>
                ) : (
                  <Help run={run} />
                )}
              </>
            )}
          </div>
        ) : (
          <div className="scroll-area home-scroll">
            <div className="terminal">
              <TerminalPath path={path} />
              <Home showBack={path === "/contact"} />
            </div>
          </div>
        )}
        <Prompt key={location.key} run={run} />
      </main>
      <Analytics />
      <SpeedInsights />
    </>
  );
}
