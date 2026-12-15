import { getCollection } from 'astro:content';

export async function GET() {
	const entries = await getCollection('wiki');
	const baseUrl = 'https://teochew.wiki';

	const staticPaths = [
		'/',
		'/wiki/',
		'/wiki/humanities/',
		'/wiki/language/',
		'/wiki/travel/',
		'/about/',
		'/ime/',
		'/contribute/',
		'/support/',
		'/thanks/',
		'/legal/',
	];
	const wikiPaths = entries.map((e) => `/wiki/${e.id}/`);
	const allPaths = [...staticPaths, ...wikiPaths];

	const urls = allPaths
		.map((path) => {
			const loc = `${baseUrl}${path}`;
			const priority = path === '/' ? '1.0' : path === '/wiki/' ? '0.9' : '0.8';
			return `  <url>\n    <loc>${loc}</loc>\n    <priority>${priority}</priority>\n  </url>`;
		})
		.join('\n');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
		},
	});
}
