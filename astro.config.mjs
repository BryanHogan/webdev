import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

import sitemap from "@astrojs/sitemap";
import { satteri } from '@astrojs/markdown-satteri';
import peleDiagrams from './src/plugins/pele.mjs';

// https://astro.build/config
export default defineConfig({
	site: 'https://webdev.bryanhogan.com',
	markdown: { processor: satteri({ mdastPlugins: [peleDiagrams] }) },
	integrations: [starlight({
		title: 'Web Dev',
		logo: {
			src: './src/assets/Penguin-Web-Dev-Bryan-Hogan-Logo.svg',
		},
		lastUpdated: true,
		disable404Route: true,
		social: [
			{ icon: "github", label: "GitHub", href: "https://github.com/BryanHogan/webdev" },
			{ icon: "instagram", label: "Instagram", href: "https://www.instagram.com/bryanhoganme/" },
			{ icon: "blueSky", label: "BlueSky", href: "https://bsky.app/profile/bryanhogan.com" },
			{ icon: "mastodon", label: "Mastodon", href: "https://mastodon.social/@BryanHogan" },
			{ icon: "threads", label: "Threads", href: "https://www.threads.net/@bryanhoganme" },
			{ icon: "rss", label: "RSS", href: "https://bryanhogan.com/rss.xml" },
		],
		editLink: {
			baseUrl: 'https://github.com/bryanhogan/webdev/edit/master/',
		},
		customCss: [
			"./src/styles/custom.css",
		],
		sidebar: [
			{
				label: "Getting Started",
				items: [
					{ label: "Beginner Introduction", link: "start/beginner-introduction/" },
					{ label: "Ways To Build Web", link: "start/ways-to-build/" },
					{ label: "Launch Steps Checklist", link: "start/checklist/" }
				]
			},
			{
				label: "Visual Design & UX ✨",
				items: [
					{ label: "Building UI & UX", link: "visual-design/building-ui-ux/"},
					{ label: "Picking Colors", link: "visual-design/colors/"},
				],
			},
			{
				label: "CSS 🎨",
				items: [
					{ label: "CSS Setup", link: "css/css-setup/"},
					{ label: "CSS Reset", link: "css/css-reset/"},
					{ label: "CSS Variables", link: "css/variables/"},
					{ label: "Global CSS", link: "css/global-css/"},
					{ label: "Utility Classes", link: "css/utility-classes/", badge: "new"},
					{ label: "Spacing", link: "css/spacing/"}
				],
			},
			{
				label: "SEO 🔍",
				items: [
					{ label: "SEO", link: "seo/introduction/", badge: "new" },
					{ label: "<Head>", link: "seo/head/" }
				],
			},
			{
				label: "Frameworks 🖼️",
				items: [
					{ label: "Which web framework", link: "frameworks/which-framework" },
				],
			},
			{
				label: "Components 🧩",
				items: [
					{ label: "Components", link: "components/introduction/" }
				],
			},
			{
				label: "Miscellaneous",
				items: [
					{ label: "About", link: "miscellaneous/about/"},
					{ label: "Styling Markdown", link: "miscellaneous/styling-markdown/"},
					{ label: "Resources", link: "miscellaneous/resources/" }
				]
			},
		],
		favicon: "/favicon/favicon.svg",
		head: [
			{
				tag: 'script',
				attrs: {
					src: 'https://analytics.bryanhogan.me/script.js',
					'data-website-id': '6ce4393c-8e8b-4b83-80a4-c4fca4718e5b',
					defer: true,
				},
			},
			{
				tag: 'link',
				attrs: {
					rel: 'icon',
					href: '/favicon/favicon.ico',
					sizes: '32x32',
				},
			},
		],
	}), sitemap()],
});
