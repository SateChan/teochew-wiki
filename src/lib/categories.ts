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
		name: '潮州話與方言',
		enName: 'Language',
		summary: '保留古漢語八音系統與文白異讀的南國雅言，收錄拼音、俗語與日常會話。',
		accent: '#9A3412',
	},
	food: {
		key: 'food',
		name: '飲食與工夫茶',
		enName: 'Cuisine & Tea',
		summary: '從一壺三杯的工夫茶道到牛肉火鍋、粿品與生醃，記錄潮汕人的味覺哲學。',
		accent: '#B45309',
	},
	history: {
		key: 'history',
		name: '歷史與海絲',
		enName: 'History',
		summary: '韓江流域的古城文脈、紅頭船出海與跨洋過番的潮人華僑記憶。',
		accent: '#1E40AF',
	},
	culture: {
		key: 'culture',
		name: '民俗與非遺',
		enName: 'Folklore & Craft',
		summary: '英歌舞的鼓點、營老爺的煙火、潮劇唱腔以及嵌瓷木雕裏的匠心。',
		accent: '#065F46',
	},
};

export const CATEGORY_LIST = Object.values(CATEGORIES);
