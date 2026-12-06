// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const section = (label, directory) => ({
	label,
	items: [{ autogenerate: { directory: `curiosities/${directory}` } }],
});

// https://astro.build/config
export default defineConfig({
	site: 'https://mikhailspirin.github.io',
	base: '/khaki-book',
	integrations: [
		starlight({
			title: 'The Dark Khaki Book',
			description: 'Builds, repairs and music by Mykhailo Spirin, plus a book of curiosities.',
			social: [
				{ icon: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@LastAwAken' },
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/MikhailSpirin' },
			],
			sidebar: [
				{ label: 'About the book', slug: 'curiosities' },
				section('Electronics', 'electronics'),
				section('Generative', 'generative'),
				section('Music', 'music'),
				section('Media', 'media'),
				section('Coding', 'coding'),
			],
		}),
	],
});
