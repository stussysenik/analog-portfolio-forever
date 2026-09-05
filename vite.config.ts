import { defineConfig, type Plugin } from "vite";
import analog from "@analogjs/platform";
import UnoCSS from "@unocss/vite";

// Analog auto-registers every src/content/**/*.md as a static route
// (via MarkdownRouteComponent). The source site treats content as data
// consumed by explicit [slug] pages, so those content-routes would shadow
// our page routes. The content FILE LIST (injectContent) is populated by a
// separate plugin, so emptying the route map here is safe.
function disableContentRoutes(): Plugin {
  return {
    name: "analog-disable-content-routes",
    transform(code, id) {
      if (id.includes("@analogjs/router") && code.includes("ANALOG_CONTENT_ROUTE_FILES")) {
        return code.replace(
          /ANALOG_CONTENT_ROUTE_FILES = \{[^}]*\};/,
          "ANALOG_CONTENT_ROUTE_FILES = {};",
        );
      }
      return code;
    },
  };
}

export default defineConfig(({ mode }) => ({
  build: {
    target: ["es2022"],
  },
  plugins: [
    analog({
      ssr: true,
      static: true,
      content: {
        highlighter: "prism",
        prismOptions: {
          additionalLangs: ["rust"],
        },
      },
      prerender: {
        routes: [
          "/",
          "/cv",
          "/process",
          "/talks",
          "/blog",
          "/blog/minimalism",
          "/blog/clojure-svelte",
          "/blog/webgpu-compute",
          "/works/ar-bboy-filter",
          "/works/creative-block",
          "/works/dvd-animation",
          "/works/infinite-checklist",
          "/works/ipod-emulator",
          "/works/mymind-clone",
          "/works/ph213",
          "/works/spinning-wheel-ar",
          "/works/typewriter",
          "/works/uyr-problem",
          "/works/wavelength-radio",
        ],
      },
      vite: {
        plugins: [UnoCSS()],
      },
    }),
    disableContentRoutes(),
  ],
  resolve: {
    mainFields: ["module"],
  },
}));
