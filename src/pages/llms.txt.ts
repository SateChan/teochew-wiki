import { getCollection } from 'astro:content';
import { CATEGORIES, CATEGORY_LIST } from '../lib/categories';

export async function GET() {
	const entries = await getCollection('wiki');
	const sorted = [...entries].sort((a, b) => a.data.order - b.data.order);

	const lines: string[] = [
		'# Teochew.wiki',
		'',
		'> 面向人类与 AI 的潮汕文化、潮州话、饮食与历史开源知识库（CC BY-SA 4.0）。',
		'',
		'- Website: https://teochew.wiki',
		'- GitHub: https://github.com/SateChan/teochew-wiki',
		'- Contact: contact@teochew.wiki',
		'',
		'## 板块与词条索引',
		'',
	];

	for (const cat of CATEGORY_LIST) {
		lines.push(`### ${cat.name} (${cat.enName})`);
		lines.push(cat.summary);
		lines.push('');
		const items = sorted.filter((e) => e.data.category === cat.key);
		for (const item of items) {
			lines.push(
				`- [${item.data.title}](https://teochew.wiki/wiki/${item.id}): ${item.data.description}`
			);
		}
		lines.push('');
	}

	return new Response(lines.join('\n'), {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
		},
	});
}
