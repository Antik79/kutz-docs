// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Published on GitHub Pages at https://antik79.github.io/kutz-docs/
// For a custom domain later: set `site` to it, drop `base`, and add public/CNAME.
export default defineConfig({
	site: 'https://antik79.github.io',
	base: '/kutz-docs',
	integrations: [
		starlight({
			title: 'KUTZ',
			description:
				'User manual for KUTZ, the slicer and sampler by Monkey Business Soundsystem.',
			components: { SiteTitle: './src/components/SiteTitle.astro' },
			favicon: '/favicon.svg',
			customCss: ['./src/styles/kutz.css'],
			social: [
				{
					icon: 'github',
					label: 'Downloads & releases',
					href: 'https://github.com/Antik79/kutz-releases/releases',
				},
			],
			editLink: { baseUrl: 'https://github.com/Antik79/kutz-docs/edit/main/' },
			lastUpdated: true,
			sidebar: [
				{
					label: 'Getting started',
					items: [
						'getting-started/introduction',
						'getting-started/installation',
						'getting-started/first-beat',
					],
				},
				{
					label: 'The interface',
					items: ['interface/overview', 'interface/controls', 'interface/header'],
				},
				{
					label: 'Samples & slices',
					items: [
						'slicing/loading-samples',
						'slicing/slicing-modes',
						'slicing/slice-editor',
						'slicing/pads-and-banks',
						'slicing/slice-settings',
						'slicing/resample',
					],
				},
				{
					label: 'Playing',
					items: ['playing/slices-and-keys', 'playing/break', 'playing/keyboard-and-midi'],
				},
				{
					label: 'Sound',
					items: [
						'sound/voice',
						'sound/filter',
						'sound/amp',
						'sound/cyclic-stretch',
						'sound/vintage',
					],
				},
				{
					label: 'Modulation',
					items: [
						'modulation/overview',
						'modulation/lfos',
						'modulation/macros',
						'modulation/performance-sources',
						'modulation/matrix',
					],
				},
				{
					label: 'Effects',
					items: ['effects/fx-rack', 'effects/effects'],
				},
				{
					label: 'Reference',
					items: [
						'reference/shortcuts',
						'reference/parameters',
						'reference/saving-and-files',
						'reference/kits',
						'reference/whats-coming',
					],
				},
				{
					label: 'Help',
					items: ['help/faq', 'help/troubleshooting', 'help/reporting-problems'],
				},
			],
		}),
	],
});
