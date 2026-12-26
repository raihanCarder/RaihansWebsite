# Raihan Carder’s portfolio

[raihancarder.com](https://raihancarder.com/) · [Design and navigation](docs/PRD.md) · [Content and original assets](specs/README.md)

Run `npm ci` and `npm run dev` to preview locally. Use `npm run build` and `npm run preview` to serve the production build.

Vite generates HTML with [page-specific titles](specs/about.md#page-titles-and-social-previews) for direct visits and link previews. Vercel serves these files at clean URLs such as `/projects/hackathons/feel` and falls back to the home page for React to handle redirects and unknown routes. The production build imports the assets it uses from `specs/assets/`.

## Linting and formatting

Run `npm run check` before submitting changes. It runs ESLint and Prettier without editing files.

| Tool                         | Check                  | Apply fixes        |
| ---------------------------- | ---------------------- | ------------------ |
| [ESLint](eslint.config.js)   | `npm run lint`         | `npm run lint:fix` |
| [Prettier](.prettierrc.json) | `npm run format:check` | `npm run format`   |

ESLint treats warnings as failures. Prettier uses a 100-column print width. See [.prettierignore](.prettierignore) for exclusions.
