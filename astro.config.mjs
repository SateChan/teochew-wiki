// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://teochew.wiki',
	integrations: [
		starlight({
			title: 'Teochew Wiki',
			logo: {
				light: './src/assets/logo-dark.svg',
				dark: './src/assets/logo-light.svg',
				replacesTitle: true,
			},
			favicon: '/favicon.svg?v=2',
			head: [
				{
					tag: 'link',
					attrs: {
						rel: 'apple-touch-icon',
						sizes: '180x180',
						href: '/apple-touch-icon.png',
					},
				},
			],
			defaultLocale: 'root',
			locales: {
				root: {
					label: '简体中文',
					lang: 'zh-CN',
				},
			},
			sidebar: [
				{
					label: '指南',
					items: [
						{ label: '示例词条', slug: 'guides/example' },
					],
				},
				{
					label: '参考资料',
					items: [{ autogenerate: { directory: 'reference' } }],
				},
			],
		}),
	],
});
