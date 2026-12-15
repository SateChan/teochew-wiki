import { getCollection } from 'astro:content';
import { CATEGORY_LIST } from '../lib/categories';

export async function GET() {
	const entries = await getCollection('wiki');
	const sorted = [...entries].sort((a, b) => a.data.order - b.data.order);

	const lines: string[] = [
		'# Teochew.wiki',
		'',
		'> 面向人類與 AI 的潮汕文化、潮州話、飲食與歷史開源知識庫（CC BY-SA 4.0）。',
		'',
		'- Website: https://teochew.wiki/',
		'- Teochew IME (Desktop Rime): https://teochew.wiki/ime/',
		'- GitHub: https://github.com/SateChan/teochew-wiki',
		'- Contact: contact@teochew.wiki',
		'',
		'## 板塊與詞條索引',
		'',
	];

	for (const cat of CATEGORY_LIST) {
		lines.push(`### ${cat.name} (${cat.enName})`);
		lines.push(cat.summary);
		lines.push('');
		const items = sorted.filter((e) => e.data.category === cat.key);
		for (const item of items) {
			lines.push(
				`- [${item.data.title}](https://teochew.wiki/wiki/${item.id}/): ${item.data.description}`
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
