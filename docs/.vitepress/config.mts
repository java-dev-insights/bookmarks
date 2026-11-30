import { defineConfig } from "vitepress";
import { vitepressMermaidPreview } from "vitepress-mermaid-preview";
import TOP_NAVBAR from "./navs/top_navbar";
import { SIDEBAR_DEFAULT, SIDEBAR_UTILS } from "./navs/sidebars";

// Check if the build environment is GitHub Actions
const IS_GITHUB_ACTIONS = process.env.GITHUB_ACTIONS === "true";

// https://vitepress.dev/reference/site-config
export default defineConfig({
	title: "bookmarks",
	description: "bookmarks",
  srcDir: './src', 
	// Use repository name for GitHub Pages, fallback to root '/' for Netlify
	base: IS_GITHUB_ACTIONS ? "/bookmarks" : "/",
	cleanUrls: true,
	ignoreDeadLinks: true,
	head: [
		["link", { rel: "icon", href: "icons/favicon.ico" }],
		["link", { rel: "preconnect", href: "https://fonts.googleapis.com" }],
		["link", { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" }],
		["link", { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Bungee&display=swap" }],
	],
	themeConfig: {
		// https://vitepress.dev/reference/default-theme-config
		nav: TOP_NAVBAR,
		sidebar: {
			"/": SIDEBAR_DEFAULT,
			"/utils/": SIDEBAR_UTILS,
		},

		socialLinks: [{ icon: "github", link: "https://github.com/vuejs/vitepress" }],
		search: { provider: "local" },
		// TODO: Agolia AI search
	},
	markdown: {
		math: true,
		config: (md) => {
			vitepressMermaidPreview(md, {
				showToolbar: false, // Global setting: whether to show toolbar by default
			});
		},
	},
});
