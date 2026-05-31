// @ts-check
import { defineConfig } from "astro/config";

const productionBase =
  process.env.BASE_PATH ??
  (process.env.GITHUB_ACTIONS ? "/system-design-dive-landing-page/" : "/");

export default defineConfig({
  site: process.env.SITE_URL ?? "https://randspy.github.io",
  base: productionBase,
});
