export type CategoryKey = 'humanities' | 'language' | 'travel';

export interface CategoryMeta {
	key: CategoryKey;
	name: string;
	enName: string;
	summary: string;
	accent: string;
}

export const CATEGORIES: Record<CategoryKey, CategoryMeta> = {
	humanities: {
		key: 'humanities',
		name: '人文地理',
		enName: 'Humanities & Geography',
		summary: '潮汕歷史沿革、紅頭船海絲記憶、民俗非遺與韓江流域地方風物。',
		accent: '#1E40AF',
	},
	language: {
		key: 'language',
		name: '語言文字',
		enName: 'Language & Script',
		summary: '保留古漢語八音與文白異讀的潮州話，收錄音韻、詞彙與傳統漢字寫法。',
		accent: '#9A3412',
	},
	travel: {
		key: 'travel',
		name: '旅遊手冊',
		enName: 'Travel Guide',
		summary: '潮汕飲食地圖、工夫茶席體驗、古城街巷與在地實用指南。',
		accent: '#B45309',
	},
};

export const CATEGORY_LIST = Object.values(CATEGORIES);
