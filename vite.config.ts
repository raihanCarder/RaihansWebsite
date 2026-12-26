import { defineConfig, runnerImport } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [
    react(),
    {
      name: "page-titles",
      apply: "build",
      enforce: "post",
      async generateBundle(_, bundle) {
        // Link preview crawlers read the HTML before React runs.
        const index = bundle["index.html"];
        if (index?.type !== "asset") throw new Error("Missing index.html");
        const html = index.source.toString();
        const { module } = await runnerImport<{
          pageNames: Map<string, string>;
          pageTitle: (path: string) => string;
        }>("./src/data/content.ts");
        const homeTitle = module.pageTitle("/");
        if (html.split(homeTitle).length !== 4) {
          throw new Error("Check the document, Open Graph and Twitter titles in index.html");
        }
        for (const path of module.pageNames.keys()) {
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
              .replace("https://raihancarder.com/", "https://raihancarder.com" + path),
          });
        }
      },
    },
  ],
  base: "/",
});
