// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://teochew.wiki',
	integrations: [
		starlight({
			title: 'Teochew Wiki',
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
