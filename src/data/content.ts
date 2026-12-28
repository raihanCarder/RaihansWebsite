import { projectFolders, projects } from "./projects";
import resume from "../../specs/assets/resume/Raihan_Carder_Resume.pdf";

export const resumeLink = { label: "Resume", href: resume, download: "Raihan_Carder_Resume.pdf" };

export const contacts: { label: string; href: string; download?: string }[] = [
  resumeLink,
  { label: "GitHub", href: "https://github.com/raihanCarder" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/raihan-carder/" },
  { label: "Devpost", href: "https://devpost.com/raihancarder" },
  { label: "Email", href: "mailto:raihancarder@gmail.com" },
];

export const skills = {
  Languages: "TypeScript, JavaScript, Python, Java, SQL, HTML/CSS, C, C#",
  Frameworks: "ReactJS, Next.js, Node.js, FastAPI, Tailwind CSS, Android SDK",
  "Databases & ORM": "PostgreSQL, MySQL, Firebase Firestore, MongoDB, Prisma",
  "Cloud & Tools": "AWS, Docker, GitHub, Linux, Vercel, Jira",
  Other: "Bilingual (English & French)",
};

export const profilePages = {
  "/education": "Education",
  "/experience": "Experience",
  "/skills": "Skills",
  "/hobbies": "Hobbies",
} as const;

export type ProfilePage = (typeof profilePages)[keyof typeof profilePages];

export function profilePage(path: string) {
  return Object.hasOwn(profilePages, path)
    ? profilePages[path as keyof typeof profilePages]
    : undefined;
}

export const pageNames = new Map<string, string>([
  ["/", "Home"],
  ...Object.entries(profilePages),
  ["/projects", "Projects"],
  ["/contact", "Contact"],
  ["/theme", "Theme"],
  ["/help", "Help"],
]);

for (const { path, title } of [...projectFolders, ...projects]) {
  pageNames.set(path, title);
}

export const siteOrigin = "https://www.raihancarder.com";

export function canonicalUrl(path: string) {
  // Contact shows the home profile with focus on the email link.
  return siteOrigin + (path === "/contact" ? "/" : path);
}

export function pageTitle(path: string) {
  const fallback = path.startsWith("/projects/") ? "Project not found" : "Home";
  return `${pageNames.get(path) ?? fallback} | Raihan Carder`;
}

export const actions = [
  { path: "/home", label: "Home" },
  { path: "/about", label: "About Raihan" },
  { path: "/education", label: profilePages["/education"] },
  { path: "/experience", label: profilePages["/experience"] },
  { path: "/projects", label: "Projects" },
  { path: "/skills", label: profilePages["/skills"] },
  { path: "/hobbies", label: profilePages["/hobbies"] },
  { path: "/resume", label: "Download Resume" },
  { path: "/contact", label: "Contact by email" },
  { path: "/back", label: "Back" },
  { path: "/theme", label: "Theme" },
  { path: "/help", label: "Help" },
  ...[...projectFolders, ...projects].map(({ path, title }) => ({ path, label: title })),
];

export const themes = [
  ["Sky Blue", "#77C7FF"],
  ["Lavender", "#B9A2FF"],
  ["Mint", "#64E7BD"],
  ["Rose", "#FF92BB"],
];
