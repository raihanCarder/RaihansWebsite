# Raihan Carder’s terminal portfolio

**Approved design** · [Content library](../specs/README.md) · [Asset inventory](../specs/assets.md)

## Purpose

Help visitors understand who Raihan is, what he has built and how to reach him. The page should feel familiar to someone who uses a coding terminal and be just as easy to explore for someone who has never typed a command.

| Visitor                         | What success looks like                                                                                                      |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Recruiter                       | Can find Raihan’s degree, current year, employer and internship dates, then download the resume or send an email.            |
| Developer or technical reviewer | Can find a project, understand the problem it solves, inspect its stack and follow a link to the source, demo or submission. |
| Someone getting to know Raihan  | Can read his introduction, find his interests outside software and explore his work at their own pace.                       |

## First impression

Use the **stacked profile** concept. A thin terminal frame brings the name, introduction, ASCII portrait and contact links together. Below it, one column of compact sections reads like a resume. Visitors can scan the summaries before opening anything.

The sketch shows the default desktop layout. Bracketed labels mark the positions of artwork or controls. Keep the home profile, sections and prompt visible together at typical window sizes. Place the search bar directly beneath Hobbies, with no spacer. On phones, the portrait sits beneath the links and the Theme and Help controls show icons only.

```text
╭─ ~ ────────────────────────────────────────────────────────╮
│ Raihan Carder                             [ASCII portrait] │
│ ❯ /about                                                   │
│ I study computer science at UofT and build                 │
│ full-stack, AI and mobile apps in Toronto.                 │
│                                                            │
│ Resume ↓   GitHub ↗   LinkedIn ↗   Devpost ↗   Email ↗     │
╰────────────────────────────────────────────────────────────╯

  Education
  └─ [UofT] University of Toronto Scarborough
            HBSc Computer Science (Co-op) · 3rd year   2024 – Present
  ────────────────────────────────────────────────────────────
  Experience
  └─ [Rocket] Rocket Innovation Studio (Rocket Companies)   Sep 2026 – Present
            Software Developer Intern
  ────────────────────────────────────────────────────────────
  Projects (9)
  └─ Awards  ·  Hackathons  ·  Personal  ·  School
  ────────────────────────────────────────────────────────────
  Skills
  ────────────────────────────────────────────────────────────
  Hobbies

  ❯ Jump to a section…                       [Theme]   [Help]
  ⌨ Fully navigable with keyboard
```

## Terminal paths and navigation

The terminal frame stays in place as visitors move between pages. Its top border shows the current location as a visual path. The path has no click or keyboard action and is skipped by Tab and arrow keys. The search bar (terminal prompt), Theme, Help and keyboard hint follow the content and stay visible on every route, including direct loads and unknown projects.

| Terminal path                 | Browser URL path            | What opens                                                                                         |
| ----------------------------- | --------------------------- | -------------------------------------------------------------------------------------------------- |
| `~`                           | `/`                         | The stacked home profile and section summaries                                                     |
| `~/projects`                  | `/projects`                 | Four folders in this order — Awards, Hackathons, Personal and School                               |
| `~/projects/hackathons`       | `/projects/hackathons`      | Projects in Hackathons. Each [folder](../specs/projects.md#project-folders) has a shareable path.  |
| `~/projects/hackathons/feel`  | `/projects/hackathons/feel` | The full page for **feel**. Each project has its own [path](../specs/projects.md#folder-previews). |
| `~/education`, `~/experience` | `/education`, `/experience` | Separate pages for education and work experience                                                   |
| `~/skills`, `~/hobbies`       | `/skills`, `/hobbies`       | Separate pages for grouped skills and the hobbies gallery                                          |

A project URL includes its containing folder. Redirect previous links such as `/projects/feel` to `/projects/hackathons/feel`.

Every subpage has a visible `← Back` link. From a project it returns to the folder containing that project, even on a direct visit. From a group of projects it returns to the four folders. From Education, Experience, Skills, Hobbies and the directory it returns home and focuses the corresponding link. Help and Theme return to their opener, with Home as the fallback for direct visits.

Each page has a shareable URL. Use `Page name | Raihan Carder` for the [document and social preview titles](../specs/about.md#page-titles-and-social-previews). Opening a link, entering a command or pressing Enter on a folder leads to the same destination. Support direct loads, refresh and browser Back/Forward. On return to either grid, restore the previous scroll position and focus the folder just visited. For an unknown project, show “Project not found” with links to Projects and Home.

## Home content and interactions

At widths up to 700 px, shorten three home rows. Education and Experience show the logo, organization name and dates. Projects shows its heading and total count. Keep the degree, year of study, job title, parent company and folder names on the corresponding pages.

On mobile, use the available height for the profile and five section links. Separate the introduction, contact links and portrait with clear gaps. Distribute the remaining space evenly across the rows. Keep the prompt directly below Hobbies and the keyboard hint above the bottom safe area. On short screens, reduce the portrait and spacing before letting the content scroll.

The table describes the full desktop summaries.

| Section                              | Visible at first glance                                                                           | On interaction                                                                                                        |
| ------------------------------------ | ------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| [About me](../specs/about.md)        | Name, introduction, location, portrait and icons on all five [contact links](../specs/contact.md) | Resume downloads the PDF. Profile links open their named destinations. Email opens a message addressed to Raihan.     |
| [Education](../specs/education.md)   | UofT logo, school, degree, 3rd year and 2024 – Present                                            | Show the same dates and year of study alongside the specialization, campus and coursework.                            |
| [Experience](../specs/experience.md) | Rocket logo, Rocket Innovation Studio (Rocket Companies), role and dates                          | Show the team, work and tech stack with a link to [Rocket Innovation Studio](https://www.rocketinnovationstudio.ca/). |
| [Projects](../specs/projects.md)     | Total project count and all four folder names in directory order                                  | Open `~/projects`. The entire row, including the folder names, is one link to the directory.                          |
| [Skills](../specs/skills.md)         | Section heading and code icon                                                                     | Show the five categories in the skills spec without links. Preserve the resume order of both categories and items.    |
| [Hobbies](../specs/hobbies.md)       | Section heading and mountain icon                                                                 | Show an ASCII gallery with personal captions.                                                                         |

Each of the five home sections is a single full-row link with the same hover and keyboard focus styles. The focus ring surrounds the entire row, including the Education and Experience summaries. Skills and Hobbies show their content only on the destination page.

### Hobbies gallery

Directly below the Hobbies heading, show Gym and Bouldering together first, then Travel, then Reading and Music together. When the gallery is 560 px wide or narrower, show one hobby per page in the same order. Keep the current hobby visible when the layout changes. Use the active theme colour for the drawings.

Place a short, smaller first-person caption under each title. Show the three favourite books as a ranked list. On single-hobby pages, reserve space for the tallest caption at the current width and text size so the frame, page controls and prompt stay in place.

Centre the previous and next buttons around the page count below the captions. Cycle in both directions without changing the URL or moving focus. Announce the new page number and hobby titles to screen readers and hide the ASCII characters. Page Up and Page Down account for the height of the gallery controls so no caption lines are skipped.

## Projects directory

Selecting Projects opens four pixel-art folders in the terminal. Show the project count under each name. Each project appears in exactly one [folder](../specs/projects.md#project-folders). Both winners belong only to Awards.

```text
╭─ ~/projects ───────────────────────────────────────────────╮
│ ← Back                                           4 folders │
│                                                            │
│    [Trophy]        [Code]        [Person]         [Cap]    │
│    ❯ Awards      Hackathons      Personal        School    │
│   2 projects     5 projects      1 project      1 project  │
╰────────────────────────────────────────────────────────────╯

  ❯ Jump to a section…                      [Theme]   [Help]
  ⌨ Fully navigable with keyboard
```

- Draw each folder with crisp, stepped edges, a raised tab, a sheet of paper peeking out and a front flap in the active theme colour. Centre a dark pixel icon on the flap. Reuse project icons on their detail pages.
- Opening a group shows its projects in portfolio order. Centre a bold title and short summary below each project folder. Give both winners a gold pixel trophy and a [short award label](../specs/projects.md#folder-previews) visible without hover in every theme.
- On wide screens, use four columns for the groups and up to three for projects. Reduce to two columns when space is limited and one on narrow phones. Centre a single project. Scroll overflowing grids inside the frame so Back, the prompt and the keyboard hint remain visible.
- Make each folder and its text a single link. One click, tap or Enter opens it. Use the title as the accessible name and associate the count or summary and award as its description. Only the keyboard-focused item gets the accent outline, tinted background and `❯` marker beside its title.

### Inside a project

Keep the terminal frame, path, prompt and keyboard hint in place. Put “← Back” at the upper left and the project dates at the upper right. When the project information exceeds the available height, scroll the overview, links, screenshot, award, stack and description together inside the frame. Keep Back and the dates above this scrolling area and the search bar below it.

On desktop, use the left two-fifths for the folder icon, title, category, summary and underlined project links. Give the [original screenshot](../specs/assets.md#project-previews) the wider right column and preserve its aspect ratio. On mobile, stack the screenshot below the summary and links. Only offer a demo where a URL exists.

Below a dashed divider, show the complete award name beside a gold trophy when applicable, followed by a `❯ Tech stack` heading and the technologies. End with the remaining project description without repeating the summary. Omit the Type and Status line.

For example, `~/projects/awards/check-in-champions` pairs the football folder and GitHub and Devpost links with the [match screenshot](../specs/assets/projects/check-in-champions.jpg). The short “Stay22 API winner” label from the directory becomes the [full award name](../specs/projects.md#check-in-champions) here.

## Terminal controls

The prompt is an optional shortcut to the same actions available on screen. Clicking, tapping or pressing Enter on the empty prompt opens a list of named actions. Typing filters the list.

Directly below the input, show a small Lucide `Keyboard` icon followed by **Fully navigable with keyboard**. Keep the hint visible on desktop and mobile, including when the input has focus. Use the secondary text colour, hide the decorative icon from screen readers and associate the hint with the input using `aria-describedby`.

| Command                                            | Equivalent visible control    | Result                                                                                                                                                    |
| -------------------------------------------------- | ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/home`, `/about`                                  | Home in Help                  | Return to the introduction at `~`.                                                                                                                        |
| `/education`, `/experience`, `/skills`, `/hobbies` | Corresponding heading         | Open the separate page and focus its title.                                                                                                               |
| `/projects`                                        | Projects link                 | Open the folder grid at `~/projects`.                                                                                                                     |
| `/projects/awards`, `/projects/hackathons`         | Awards and Hackathons folders | Open the selected group of projects.                                                                                                                      |
| `/projects/personal`, `/projects/school`           | Personal and School folders   | Open the selected group of projects.                                                                                                                      |
| `/projects/hackathons/feel`                        | The **feel** folder           | Open that project's page. Accept the same pattern for every [project path](../specs/projects.md#folder-previews).                                         |
| `/back` (alias `/up`)                              | ← Back                        | Go to the parent directory. At home, stay at `~`.                                                                                                         |
| `/resume`                                          | Resume link                   | Download `Raihan_Carder_Resume.pdf`.                                                                                                                      |
| `/contact`                                         | Profile contact links         | Return home and focus Email. Keep the existing `/contact` URL working the same way.                                                                       |
| `/theme`                                           | Palette icon labelled “Theme” | Open the colour chooser at `/theme`.                                                                                                                      |
| `/help`                                            | Help button                   | Open `/help` with keyboard shortcuts and clickable commands. Scroll the Help content when needed, keeping Back, the prompt and the keyboard hint visible. |

An unknown command keeps the visitor’s place and offers Help. Announce the error and how to open Help when the visitor submits it. Commands run locally from this fixed list. The portfolio has no shell access, AI chat service or command history requirement.

### Arrow-key navigation

Visitors can explore the entire portfolio using the arrow keys, Enter and Escape without typing a command. On the first Down press from the page background, focus the first visible action. Up from the background starts at the last visible control. Leave focus unset on initial load.

| Keys                | Behaviour                                                                                                                                                                                                                                                 |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ↓ / ↑               | Outside the grid, move to the next or previous visible control in reading order, including Back, section headings, project actions, the prompt, Theme and Help. Skip hidden content and stop at the ends.                                                 |
| → / ←               | Within a row of links or buttons, move right or left between controls.                                                                                                                                                                                    |
| Page Up / Page Down | Scroll through longer content while the search bar remains visible.                                                                                                                                                                                       |
| Enter               | Activate the focused link or button or confirm the highlighted choice. Space also activates buttons.                                                                                                                                                      |
| Escape              | Dismiss an open list or menu first and restore focus to its opener. Otherwise go up one level from project to group, group to Projects, or Projects to the home link for that section. From a profile page, return home and focus the corresponding link. |

**Inside the folder grid**, focus the first folder on entry to either level. Left and Right move one folder across the row without wrapping. Up and Down move one visible row in the same column, choosing the nearest folder if the last row is short. Up from the first row reaches the Back link. Down from the last row reaches the prompt. Follow the actual column count after a resize, including a single column on mobile.

Enter opens the focused folder and moves focus to the first project in a group or to the title on a detail page. Returning via ← Back, Escape or browser Back restores the folder highlight. Preserve the same focus behaviour for mouse and touch navigation without forcing a keyboard highlight on pointer users.

When command suggestions, Help or the theme chooser are open, Up and Down move through their choices. In the input, preserve Left and Right for caret movement and keep native editing shortcuts. With suggestions closed, Up and Down can move out of the input. Reaching the input with an arrow key must not open suggestions automatically.

Keep Tab and Shift+Tab available in normal document order. Leave browser shortcuts and modified arrow keys alone. Scroll the focused item into view when needed and keep it clear of overlays.

### Focus highlight

Give the focused section or folder a subtle fill in the active theme colour and a leading `❯` marker. Outline keyboard-focused links, buttons and page titles with a 2 px accent ring, including individual links within a row. Use the same accent for the active suggestion or menu choice. Keep the marker or outline visible so focus is identifiable without colour.

When the prompt has focus by mouse, touch or keyboard, give the command bar a subtle charcoal background and leave the input free of an accent ring. Show the first letter of the empty prompt’s placeholder in a light block cursor. While typing, use the browser’s editing caret with a block shape where supported. Clear the background when focus leaves the input.

Only one navigation target should appear active at a time. Moving focus must not activate a link. Theme previews update the highlight immediately, and cancelling restores the previous accent. Keep the saved theme’s checkmark distinct from keyboard focus.

## Visual design

- Use **IBM Plex Mono** throughout, with a monospace fallback. Give the name the strongest weight, section titles the next level and supporting details a quieter colour.
- Use charcoal `#111111`, primary text `#F5F5F5` and secondary text `#A3A3A3`. Separate sections with thin dashed rules. Use the accent for the profile border, prompt, portrait and focused controls.
- Create the ASCII portrait from [Raihan’s profile photo](../specs/assets/personal/profile-photo.jpg). Crop to the face and shoulders, keeping the hair and sunglasses recognizable. Show only “Raihan Carder” as selectable heading text, without a trailing cursor, and hide decorative characters from screen readers.
- Pair section headings with small Lucide outline icons. Place a **24–32 px organization logo beside each institution or company name**, aligned with the first text line. Preserve aspect ratio and brand colours in every theme.
- Use the [existing Rocket logo](../specs/assets/logos/rocket-logo.jpeg). Use the [UofT icon](../specs/assets/logos/uoft.ico). The archived CREATE UofT mark belongs to a different organization. If a logo is unavailable, keep the name readable and use the section icon as a fallback.

### Theme chooser

| Accent   | Colour    | Role                     |
| -------- | --------- | ------------------------ |
| Sky Blue | `#77C7FF` | Default for first visits |
| Lavender | `#B9A2FF` | Alternative              |
| Mint     | `#64E7BD` | Alternative              |
| Rose     | `#FF92BB` | Alternative              |

Show each swatch with its colour name and mark the current choice with a check. Allow preview by pointer or keyboard focus. Click, tap or press Enter to select. Escape cancels the preview and restores the prior colour. Return focus to the control that opened the chooser.

Remember confirmed selections in local storage. Use Sky Blue when there is no valid saved preference. If storage is unavailable, keep theme switching usable for the current visit.

## Accessibility and responsive behaviour

### Search bar and scrolling

- Place the search bar immediately after the last item or terminal frame in normal document flow. Keep the keyboard hint directly beneath the input and open suggestions above it. On desktop, leave unused window space below the hint.
- At widths up to 700 px, fill the available height above the prompt on every page. Keep Back and any dates or counts above the scrolling content. Distribute extra space across course lists, skill groups, folders, gallery content and theme choices. Centre short entries such as Experience and single projects as a group. Keep the prompt and hint at the same height when changing pages.
- Only when the search bar or hint would fall outside the viewport, limit the height of the content above them and let that content scroll. Show a vertical scrollbar when needed. Keep every line reachable without letting the search bar cover the content or requiring visitors to scroll the whole page.
- Recalculate the available content height on resize and orientation change. Keep focused controls in view while navigating with Tab and arrow keys. Support wheel, touch and keyboard scrolling for long project descriptions. Give the Education and Skills panels a Tab stop when their content overflows.

### Layout and accessibility

- Target WCAG 2.2 AA. Use semantic headings, native buttons and links, visible focus, and expanded or collapsed states that screen readers announce. Treat adjacent logos and terminal markers as decorative. Describe each project screenshot and include the directory name with its count in the accessible heading.
- Make every action usable by mouse, touch and keyboard. Provide touch targets of at least 44 × 44 CSS pixels. Keep essential information visible without hover.
- Keep the introduction immediately readable. Avoid a startup sequence or typing delay. Honour reduced motion for scrolling, transitions and animations.
- On narrow screens, allow the name and links to wrap, move dates below the organization name and scale the portrait down before it competes with the text. At 320 CSS pixels, keep the page free of horizontal scrolling. Let longer paths wrap above Back and keep the content reachable when text is enlarged.
- Reserve space for artwork and keep navigation usable while fonts or images load. A failed image must never hide text or links.

## Delivery and acceptance

1. **Documentation review — current checkpoint.** Review this PRD and the [content library](../specs/README.md). Keep the existing site, assets, dependencies and OpenSpec files intact until approval.
2. **Reset after approval.** Archive the assets under `specs/assets/`, update links and remove OpenSpec and the old frontend. Retain a blank React, TypeScript and Vite app with ESLint, deployment configuration, Vercel Analytics and Speed Insights.
3. **Build the portfolio.** Implement the shared terminal frame, profile, logos and themes. Add section navigation, the project directory and detail pages, contact actions and optional command controls.
4. **Verify before release.** Recheck the dated content, official UofT mark and preferred sharing URL. Run lint and the production build, then complete the checks below.

### Release checks

- [ ] On Hobbies, cycle through three pages on desktop and five single-hobby pages on phones. Check that the frame, controls and prompt stay in place between phone pages. Verify wraparound, keyboard focus, page announcements and that the current hobby stays visible on resize.
- [ ] At short and tall desktop and phone sizes, check every route. On mobile, the terminal fills the space above the prompt, which stays in the same position across routes. On desktop, short pages keep their natural height. Verify that only overflowing content scrolls and the prompt and hint remain visible after rotation and resizing.
- [ ] Open a long project, scroll to its final description and back, then return to the grid. Back, dates and the search bar stay visible throughout the project. The grid restores its folder focus and scroll position.
- [ ] On mobile, check that the profile and five rows fill the space above the prompt. Verify the school, employer, dates, project count, resume and contact links. Open Education, Experience and Projects to find the degree and year, job title and parent company, and folder names. Verify that desktop Home also shows those details.
- [ ] One click on Projects opens Awards (2), Hackathons (5), Personal (1) and School (1) in that order. Verify nine distinct projects across the folders, each with a title and summary. Check-In Champions and SeniCare display award labels before opening and full award names inside.
- [ ] Each project opens its own shareable page in one action. Its links match the [project reference](../specs/projects.md) across all 17 destinations.
- [ ] Verify the document, Open Graph and Twitter titles and [page URLs](../specs/contact.md#website-references) in the production HTML and after navigation. Check that `/robots.txt` links to the [sitemap](../specs/about.md#page-titles-and-social-previews) and that both files load directly.
- [ ] Follow `~` → `~/projects` → `~/projects/hackathons` → `~/projects/hackathons/feel`. Verify display-only paths, Back links, direct loads, refresh, Back/Forward, parent navigation and recovery from an unknown project path.
- [ ] The UofT and Rocket logos sit beside the correct names, retain their colours and remain legible on mobile.
- [ ] Every listed command and its visible equivalent work. Keyboard-only visitors can open and dismiss both menus, recover from an unknown command and reach every link.
- [ ] Use arrows, Enter and Escape to reach every folder in one, two, three and four columns, open a project, focus its GitHub link, return to the same folder and change the theme. Repeat with Tab and Shift+Tab to check for focus traps.
- [ ] In all four themes, the focus highlight follows the exact target, stays in view and skips hidden content. Verify that Left and Right still edit the prompt and Escape restores focus after closing a menu.
- [ ] The keyboard icon and “Fully navigable with keyboard” appear directly below the input on desktop and mobile. A screen reader announces the hint with the input.
- [ ] Sky Blue appears on first visit. Preview, cancel, select and reload work for all four themes, including a test with storage unavailable.
- [ ] Check mobile and desktop layouts, 200% zoom, reduced motion, screen-reader output, focus visibility and contrast across themes. Confirm that the portrait and logos do not cause overflow or duplicate announcements.
