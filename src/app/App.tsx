import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { useLayoutEffect, useRef } from "react";
import { Navigate, useLocation, useNavigate, useNavigationType } from "react-router";
import { canonicalUrl, pageTitle, resumeLink, profilePage, siteOrigin } from "../data/content";
import { projectFolders, projects } from "../data/projects";
import { Directory, Detail } from "../pages/ProjectPages";
import { Help, Prompt, Theme, BackLink } from "../components/Controls";
import { focusControl, useKeyboard } from "./navigation";
import Home, { SectionPage } from "../pages/Home";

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
  const folder = projectFolders.find((item) => item.path === path);
  const directory = path === "/projects" || !!folder;
  const detail = path.startsWith("/projects/") && !folder;
  const utility = path === "/theme" || path === "/help";
  const framed = directory || detail || section || utility;
  const project = projects.find((item) => item.path === path);
  const parent = project ? path.slice(0, path.lastIndexOf("/")) : "/projects";
  const previous = useRef<PageState & { path: string }>({ path: "" });
  const directoryScroll = useRef<Record<string, number>>({});
  const origin = state.origin ?? "/";

  useLayoutEffect(() => {
    const title = pageTitle(path);
    document.title = title;
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", title);
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", siteOrigin + path);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", canonicalUrl(path));
  }, [path]);

  useLayoutEffect(() => {
    const { path: from, origin: backTo, opener } = previous.current;
    previous.current = { path, origin: state.origin, opener: state.opener };
    if (!from && path !== "/contact") return;
    const returning = navigation === "POP";
    const target = returning ? (path === backTo ? opener : undefined) : state.focus;
    if (directory) {
      const grid = document.querySelector<HTMLElement>(".grid");
      const visited = Array.from(document.querySelectorAll<HTMLAnchorElement>(".folder")).find(
        (link) => link.pathname === from,
      );
      if (grid) grid.scrollTop = visited || target ? (directoryScroll.current[path] ?? 0) : 0;
      focusControl(
        (target && document.getElementById(target)) ||
          visited ||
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
    else if (detail || folder) navigate(parent);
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

  if (detail && !project) {
    const legacy = projects.find((item) => "/projects/" + item.slug === path);
    if (legacy) return <Navigate replace to={{ ...location, pathname: legacy.path }} />;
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
                key={path}
                folder={folder}
                onScroll={(top) => {
                  directoryScroll.current[path] = top;
                }}
              />
            ) : section ? (
              <SectionPage title={section} />
            ) : detail ? (
              <Detail project={project} parent={parent} />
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
