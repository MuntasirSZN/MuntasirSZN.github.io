import partytown from "@astrojs/partytown";
import sitemap from "@astrojs/sitemap";
import vue from "@astrojs/vue";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://muntasir.is-a.dev",
  integrations: [vue({ devtools: true, jsx: true }), sitemap(), partytown()],
});
