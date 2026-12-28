# Raihan Carder’s portfolio

This is a React, TypeScript and Vite portfolio with a terminal-style interface. Raihan owns the design. Follow his latest instructions and preserve existing decisions outside the requested change.

## Design and web quality skills

Use [Jakub Krehel’s skills](.agents/skills/better-interface/SKILL.md) for interface work. Prefer his guidance wherever the two collections overlap, including accessibility, contrast, motion and responsive layout. Use `better-interface` for a full design review and `better-accessibility` for keyboard, focus and screen reader checks. The approved design and release checks still apply.

Use [Addy Osmani’s Web Quality Skills](.agents/plugins/web-quality-skills/skills/web-quality-audit/SKILL.md) for performance, Core Web Vitals, SEO, browser compatibility, security and Lighthouse measurements. For the accessibility portion of a web quality audit, use `better-accessibility` to interpret findings and guide fixes. Use `web-quality-skills:accessibility` only when explicitly requested.

## Workflow

1. **Read before editing.** Read [the PRD](docs/PRD.md) for approved behaviour and release checks. Start with [the specs index](specs/README.md), then read the topic files under `specs/` for content, links and assets. The PRD’s original reset and OpenSpec removal are complete. Check `git status --short` and inspect the affected source files so you can preserve work already in progress.
2. **Branch from `main`.** For every new change, create and switch to a dedicated branch from `main` before editing. Keep revisions to the same change on that branch.
3. **Make a plan.** State the intended outcome and how you’ll verify it. If a design choice remains open, ask Raihan before implementing that part. Break the plan into small, ordered tasks with a concrete check for each. Include documentation and verification where relevant.
4. **Track the work.** Create the gitignored `tasks/` directory at the repository root if missing. Keep each plan and checklist in a separate file such as `tasks/project-navigation-tasks.md`. Resume your own unfinished checklist when continuing a request. If another agent is using the same name, choose a unique suffix. Leave other agents’ files untouched and never stage task files.
5. **Implement one task at a time.** Start with the first unchecked item. Make the change, run its check, then change `- [ ]` to `- [x]`. Keep the checklist current if the scope changes. Keep the code and relevant specs in sync. When a change affects documented behaviour, content or metadata, update the implementation and the matching spec in the same task. Update the PRD for approved behaviour changes.
6. **Verify and clean up.** Compare the running site with the affected specs and resolve any differences introduced by the change. Run the applicable checks below and review the final diff, including new files. If work is blocked or a check fails, leave the checklist with the remaining work and blocker recorded. Once every task and check passes, delete only the temporary file for this plan. Preserve the PRD, specs and their release checklists. Summarize the changes and checks for Raihan.
7. **Wait for Raihan’s approval.** Leave the changes uncommitted until Raihan says they’re good. Once he approves, commit only the approved changes, push the branch and open a pull request against `main`. Share the PR link with Raihan.

## Project map

| Looking for                                                             | Start here                                                                                                                                          |
| ----------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Design, interaction rules and acceptance checks                         | [docs/PRD.md](docs/PRD.md)                                                                                                                          |
| Local plans and checklists                                              | `tasks/` (gitignored, created as needed)                                                                                                            |
| Profile copy and personal details                                       | [About](specs/about.md), [Education](specs/education.md), [Experience](specs/experience.md), [Skills](specs/skills.md), [Hobbies](specs/hobbies.md) |
| Contact details, resume, logos and screenshots                          | [Contact](specs/contact.md), [asset inventory](specs/assets.md), [original files](specs/assets/)                                                    |
| Startup, routing, page titles and return focus                          | [Entry point](src/main.tsx), [App](src/app/App.tsx), [page titles](specs/about.md#page-titles-and-social-previews), [Vite](vite.config.ts)          |
| Home and the Education, Experience, Skills and Hobbies pages            | [src/pages/Home.tsx](src/pages/Home.tsx), [ASCII portrait](src/assets/portrait.txt)                                                                 |
| Hobbies gallery, captions and illustrations                             | [Gallery](src/components/HobbyGallery.tsx), [ASCII drawings](src/assets/hobbies/)                                                                   |
| Profile routes, skill groups, contact links, commands and theme colours | [src/data/content.ts](src/data/content.ts), [contact icons](src/components/ContactIcon.tsx)                                                         |
| Project order, slugs, descriptions, awards and links                    | [Project reference](specs/projects.md), [runtime data](src/data/projects.ts)                                                                        |
| Project directory, details, folders and trophies                        | [src/pages/ProjectPages.tsx](src/pages/ProjectPages.tsx), [src/components/PixelArt.tsx](src/components/PixelArt.tsx)                                |
| Prompt, Help, Theme, Back and keyboard navigation                       | [src/components/Controls.tsx](src/components/Controls.tsx), [src/app/navigation.ts](src/app/navigation.ts)                                          |
| Layout, scrolling, responsive styles and focus highlights               | [src/styles/index.css](src/styles/index.css)                                                                                                        |
| Linting and formatting                                                  | [ESLint](eslint.config.js), [Prettier](.prettierrc.json), [formatting exclusions](.prettierignore)                                                  |
| Setup, scripts, HTML metadata and direct URL rewrites                   | [README.md](README.md), [package.json](package.json), [index.html](index.html), [vercel.json](vercel.json)                                          |

## Verification

- **App changes** — Use `npm ci` if dependencies are missing. Run `npm run dev` for local development, `npm run check` for ESLint and Prettier, `npm run build` for type checking and bundling, and `npm run preview` to inspect the production build.
- **UI changes** — Use the relevant [release checks](docs/PRD.md#release-checks) on desktop and mobile. Test a short viewport and a tall one. The prompt follows the last item without a spacer. When content overflows, it scrolls while the prompt and keyboard hint stay visible.
- **Navigation changes** — Check links, commands, direct loads, refresh and browser history. Try pointer, touch, Tab, arrows, Enter and Escape. Check that the highlight follows focus, Back restores the expected target and the terminal path stays out of the tab order.
- **Documentation changes** — Verify local links, paths and commands against the current tree. Update this map when files move.
