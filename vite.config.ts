import { defineConfig, runnerImport } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [
    react(),
    {
      name: "page-metadata",
      apply: "build",
      enforce: "post",
      async generateBundle(_, bundle) {
        // Link preview crawlers read the HTML before React runs.
        const index = bundle["index.html"];
        if (index?.type !== "asset") throw new Error("Missing index.html");
        const html = index.source.toString();
        const { module } = await runnerImport<{
          siteOrigin: string;
          canonicalUrl: (path: string) => string;
          pageNames: Map<string, string>;
          pageTitle: (path: string) => string;
        }>("./src/data/content.ts");
        const homeTitle = module.pageTitle("/");
        if (html.split(homeTitle).length !== 4) {
          throw new Error("Check the document, Open Graph and Twitter titles in index.html");
        }
        const { siteOrigin, canonicalUrl } = module;
        const homeUrl = canonicalUrl("/");
        if (html.split(homeUrl).length !== 3) {
          throw new Error("Check the canonical and Open Graph URLs in index.html");
        }

        const paths = [...module.pageNames.keys()];
        for (const path of paths) {
          if (path === "/") continue;
          const title = module
            .pageTitle(path)
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll('"', "&quot;");
          this.emitFile({
            type: "asset",
            fileName: path.slice(1) + ".html",
            source: html
              .replaceAll(homeTitle, () => title)
              .replace(`href="${homeUrl}"`, `href="${canonicalUrl(path)}"`)
              .replace(`content="${homeUrl}"`, `content="${siteOrigin}${path}"`),
          });
        }

        const entries = paths
          .filter((path) => !["/contact", "/help", "/theme"].includes(path))
          .map((path) => `  <url><loc>${canonicalUrl(path)}</loc></url>`);
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join("\n")}
</urlset>
`,
        });
        this.emitFile({
          type: "asset",
          fileName: "robots.txt",
          source: `User-agent: *\nAllow: /\n\nSitemap: ${siteOrigin}/sitemap.xml\n`,
        });
      },
    },
  ],
  base: "/",
});
