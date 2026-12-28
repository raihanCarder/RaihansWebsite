import feelImage from "../../specs/assets/projects/feel.jpg";
import checkinchampionsImage from "../../specs/assets/projects/check-in-champions.jpg";
import ecohomestudioImage from "../../specs/assets/projects/echohome.jpg";
import beaconImage from "../../specs/assets/projects/beacon.png";
import argusImage from "../../specs/assets/projects/argus_dashboard.jpg";
import senicareImage from "../../specs/assets/projects/Senicare.png";
import smartairImage from "../../specs/assets/projects/smartAirPhoto.jpg";
import music4youImage from "../../specs/assets/projects/music4you.png";
import ezformImage from "../../specs/assets/projects/ezFormPhoto.jpeg";

export const projects = [
  {
    slug: "feel",
    title: "feel",
    category: "Interactive Health Tech",
    timeline: "October 2026",
    folder: "hackathons",
    summary: "Map pain on a 3D body and share changes with your doctor.",
    description:
      "Paint four distinct sensations on a rotatable body, replay daily check-ins, and compare changes across 45 body regions. Custom shaders distinguish each sensation. Evidence-validated Gemini summaries and printable reports help you prepare for appointments.",
    image: feelImage,
    imageAlt:
      "Pain marked on the upper arm and thigh of a 3D body, with controls for sensation and intensity.",
    width: 806,
    height: 452,
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "Three.js",
      "Tailwind CSS",
      "PostgreSQL",
      "Gemini API",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/raihanCarder/hackthevalley",
      },
      {
        label: "Devpost",
        href: "https://devpost.com/software/h-am9rjy",
      },
    ],
  },
  {
    slug: "check-in-champions",
    title: "Check-In Champions",
    category: "Gamified Travel",
    timeline: "July 2026",
    folder: "awards",
    summary: "Discover hotels through collectible football cards and multiplayer duels.",
    description:
      "Open destination packs drawn from live hotel inventory, compete in World Cup-style tournaments, and book recommended stays. Gemini summarizes the options and ElevenLabs provides match commentary.",
    image: checkinchampionsImage,
    imageAlt:
      "Two hotel cards face off on a football pitch as a goal puts the left team ahead 1–0.",
    width: 806,
    height: 435,
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Prisma",
      "PostgreSQL",
      "Supabase",
      "Auth0",
      "Stripe",
      "Stay22 API",
      "Gemini API",
      "ElevenLabs",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/raihanCarder/hackthe6ix",
      },
      {
        label: "Devpost",
        href: "https://devpost.com/software/check-in-champions",
      },
    ],
    award: "Stay22 API winner",
    awardName: "Won Stay22: Peak Unhinged Big Brain Use of the Stay22 API",
  },
  {
    slug: "ecohome-studio",
    title: "EcoHome Studio",
    category: "AI Design",
    timeline: "May 2026",
    folder: "hackathons",
    summary: "Turn a design brief into a 3D home, floor plan and sustainability score.",
    description:
      "Studio Mode lets you refine materials, roof type, and eco features after the initial concept is generated.",
    image: ecohomestudioImage,
    imageAlt:
      "A 3D farmhouse with rooftop solar panels and a sustainability score of 84 out of 100.",
    width: 1200,
    height: 649,
    skills: ["Next.js", "TypeScript", "React", "Tailwind", "Three.js", "Langchain", "Supabase"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/kasimsuh/ecohome-studio",
      },
      {
        label: "Devpost",
        href: "https://devpost.com/software/ecohome-studio",
      },
    ],
  },
  {
    slug: "beacon",
    title: "Beacon",
    category: "Community Support",
    timeline: "March 2026",
    folder: "hackathons",
    summary: "Find nearby food, shelter, health and legal services.",
    description:
      "Beacon uses your location to surface trusted providers, then helps you build a longer-term stability plan grounded in local services.",
    image: beaconImage,
    imageAlt:
      "A location field set to Downtown Toronto offers nearby support using the entered or current location.",
    width: 900,
    height: 486,
    skills: [
      "Next.js",
      "TypeScript",
      "Python",
      "Supabase",
      "Gemini API",
      "Google Maps API",
      "Brave Search API",
      "Langchain",
      "PostgreSQL",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/raihanCarder/genaigenesis2026",
      },
      {
        label: "Devpost",
        href: "https://devpost.com/software/beacon-k4pstn",
      },
    ],
  },
  {
    slug: "argus",
    title: "Argus",
    category: "GovTech",
    timeline: "February 2026",
    folder: "hackathons",
    summary: "Match startups with early government contracting opportunities.",
    description:
      "Argus spots opportunities before agencies issue requests for proposals. It ranks startup matches using live signals and suggests next steps.",
    image: argusImage,
    imageAlt:
      "A globe of connected data points sits beside a ranked government contracting opportunity.",
    width: 1100,
    height: 621,
    skills: ["FastAPI", "Next.js", "React", "TypeScript", "Python", "Firebase", "Gemini API"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/raihanCarder/Argus",
      },
      {
        label: "Live Demo",
        href: "https://argus-macathon.vercel.app/",
      },
      {
        label: "Devpost",
        href: "https://devpost.com/software/argus-uipa2c",
      },
    ],
  },
  {
    slug: "senicare",
    title: "SeniCare",
    category: "Healthcare",
    timeline: "February 2026",
    folder: "awards",
    summary: "Turn remote check-ins with seniors into summaries for clinicians.",
    description:
      "A guided screening conversation and camera-based biomarker signals help clinicians triage each check-in.",
    image: senicareImage,
    imageAlt: "A clinical dashboard groups seniors by risk and flags one person for follow-up.",
    width: 768,
    height: 413,
    skills: ["React", "FastAPI", "TypeScript", "Python", "MongoDB", "Tailwind", "Gemini API"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/raihanCarder/senicare",
      },
      {
        label: "Devpost",
        href: "https://devpost.com/software/senicare",
      },
    ],
    award: "Best Use of Google Gemini API",
    awardName: "Best Use of Google Gemini API at CtrlHackDel 2026",
  },
  {
    slug: "smart-air",
    title: "Smart Air",
    category: "Healthcare",
    timeline: "Sept 2025 - Dec 2025",
    folder: "school",
    summary: "Help kids practise using an inhaler and track asthma symptoms.",
    description:
      "The Android app supports asthma education, inhaler practice, symptom logs, and parent-approved sharing with clinicians.",
    image: smartairImage,
    imageAlt: "The Smart Air wordmark above a stylized gust of wind.",
    width: 1200,
    height: 800,
    skills: ["Java", "Android SDK", "Firebase", "Agile", "Accessibility"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/raihanCarder/Smart-Air-App",
      },
    ],
  },
  {
    slug: "music4you",
    title: "Music4You",
    category: "Music Platform",
    timeline: "Dec 2025 - Apr 2026",
    folder: "personal",
    summary: "Rate music and meet people who share your taste.",
    description: "Discover new music through other listeners’ ratings and shared listening tastes.",
    image: music4youImage,
    imageAlt: "An album cover grid alongside options to view the app or create a profile.",
    width: 1024,
    height: 559,
    skills: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/raihanCarder/MusicForYou",
      },
    ],
  },
  {
    slug: "ez-form",
    title: "Ez Form",
    category: "Accessibility",
    timeline: "January 2026",
    folder: "hackathons",
    summary: "Fill out PDF forms by answering questions aloud.",
    description:
      "Ez Form extracts the fields in a PDF, reads each question aloud, and captures spoken responses to generate the completed form.",
    image: ezformImage,
    imageAlt: "A PDF upload area lets visitors choose a form to fill out by voice.",
    width: 1200,
    height: 685,
    skills: ["React", "TypeScript", "FastAPI", "Python", "Gemini API"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/raihanCarder/Ez-Form",
      },
      {
        label: "Devpost",
        href: "https://devpost.com/software/ez-form?ref_content=my-projects-tab&ref_feature=my_projects",
      },
    ],
  },
].map((project) => ({
  ...project,
  path: `/projects/${project.folder}/${project.slug}`,
}));

export type Project = (typeof projects)[number];

export const projectFolders = ["Awards", "Hackathons", "Personal", "School"].map((title) => {
  const slug = title.toLowerCase();
  const entries = projects.filter((project) => project.folder === slug);
  const summary = entries.length === 1 ? "1 project" : entries.length + " projects";
  return { slug, title, path: "/projects/" + slug, entries, summary };
});

export type ProjectFolder = (typeof projectFolders)[number];
