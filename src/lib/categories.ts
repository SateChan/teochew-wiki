export type CategoryKey = 'language' | 'food' | 'history' | 'culture';

export interface CategoryMeta {
	key: CategoryKey;
	name: string;
	enName: string;
	summary: string;
	accent: string;
}

export const CATEGORIES: Record<CategoryKey, CategoryMeta> = {
	language: {
		key: 'language',
		name: '潮州话与方言',
		enName: 'Language',
		summary: '保留古汉语八音系统与文白异读的南国雅言，收录拼音、俗语与日常会话。',
		accent: '#9A3412',
	},
	food: {
		key: 'food',
		name: '饮食与工夫茶',
		enName: 'Cuisine & Tea',
		summary: '从一壶三杯的工夫茶道到牛肉火锅、粿品与生腌，记录潮汕人的味觉哲学。',
		accent: '#B45309',
	},
	history: {
		key: 'history',
		name: '历史与海丝',
		enName: 'History',
		summary: '韩江流域的古城文脉、红头船出海与跨洋过番的潮人华侨记忆。',
		accent: '#1E40AF',
	},
	culture: {
		key: 'culture',
		name: '民俗与非遗',
		enName: 'Folklore & Craft',
		summary: '英歌舞的鼓点、营老爷的烟火、潮剧唱腔以及嵌瓷木雕里的匠心。',
		accent: '#065F46',
	},
};

export const CATEGORY_LIST = Object.values(CATEGORIES);
