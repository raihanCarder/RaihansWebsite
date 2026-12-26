# Raihan Carder’s portfolio

[raihancarder.com](https://raihancarder.com/) · [Design and navigation](docs/PRD.md) · [Content and original assets](specs/README.md)

Run `npm ci` and `npm run dev` to preview locally. Use `npm run build` and `npm run preview` to serve the production build.

The React app uses clean URLs. The Vercel rewrite serves `index.html` for direct visits to routes such as `/projects/feel`. The production build imports the assets it uses from `specs/assets/`.

## Linting and formatting

Run `npm run check` before submitting changes. It runs ESLint and Prettier without editing files.

| Tool                         | Check                  | Apply fixes        |
| ---------------------------- | ---------------------- | ------------------ |
| [ESLint](eslint.config.js)   | `npm run lint`         | `npm run lint:fix` |
| [Prettier](.prettierrc.json) | `npm run format:check` | `npm run format`   |

ESLint treats warnings as failures. Prettier uses a 100-column print width. See [.prettierignore](.prettierignore) for exclusions.
