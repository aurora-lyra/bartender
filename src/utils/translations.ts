// 统一翻译管理
export const translations = {
  // 基酒翻译
  baseSpirit: {
    whiskey: '威士忌',
    vodka: '伏特加',
    rum: '朗姆酒',
    gin: '金酒',
    tequila: '龙舌兰',
    brandy: '白兰地',
    mixed: '混合',
    champagne: '香槟',
    wine: '葡萄酒',
    prosecco: '普罗赛克',
    aperol: '阿佩罗',
    cachaca: '甘蔗酒',
    pisco: '皮斯科',
    mezcal: '梅斯卡尔',
    none: '无酒精',
    amaretto: '杏仁利口酒',
    scotch: '苏格兰威士忌',
    bourbon: '波本威士忌',
    cognac: '干邑',
    irish: '爱尔兰威士忌',
  } as Record<string, string>,

  // 口味翻译
  taste: {
    strong: '烈性',
    sweet: '甜味',
    sour: '酸味',
    bitter: '苦味',
    refreshing: '清爽',
    fruity: '果味',
    herbal: '草本',
    spicy: '辛辣',
    smoky: '烟熏',
    citrus: '柑橘',
    mint: '薄荷',
    tropical: '热带',
    creamy: '奶香',
    coffee: '咖啡',
    floral: '花香',
    savory: '咸鲜',
    dry: '干型',
    nutty: '坚果',
    warm: '温暖',
    elegant: '优雅',
    clean: '纯净',
    rich: '浓郁',
    anise: '茴香',
    botanical: '植物',
    vanilla: '香草',
    caramel: '焦糖',
    oak: '橡木',
    honey: '蜂蜜',
    berry: '浆果',
    tart: '酸爽',
    neutral: '中性',
    fizzy: '气泡',
    bubbly: '起泡',
    pomegranate: '石榴',
    grape: '葡萄',
    grassy: '青草',
    funky: '独特',
    tangy: '酸甜',
    umami: '鲜味',
    chocolate: '巧克力',
    roasted: '烘焙',
    peaty: '泥煤',
    maritime: '海洋',
    pungent: '辛辣',
    bright: '明亮',
    crisp: '清爽',
    delicate: '精致',
    romantic: '浪漫',
  } as Record<string, string>,

  // 难度翻译
  difficulty: {
    beginner: '入门',
    intermediate: '进阶',
    advanced: '专业',
  } as Record<string, string>,

  // 颜色翻译
  color: {
    amber: '琥珀色',
    red: '红色',
    green: '绿色',
    yellow: '黄色',
    orange: '橙色',
    pink: '粉红色',
    clear: '透明',
    brown: '棕色',
    white: '白色',
    purple: '紫色',
    gold: '金色',
  } as Record<string, string>,

  // 场合翻译
  occasion: {
    casual: '休闲',
    celebration: '庆祝',
    party: '派对',
    formal: '正式',
    summer: '夏日',
    winter: '冬日',
    brunch: '早午餐',
    'after-dinner': '餐后',
    aperitif: '开胃',
    romantic: '浪漫',
    'girls-night': '闺蜜之夜',
    club: '夜店',
    beach: '海滩',
    morning: '早晨',
    'non-alcoholic': '无酒精',
    'garden-party': '花园派对',
    spring: '春日',
    autumn: '秋日',
    halloween: '万圣节',
    'new-year': '新年',
    shot: '一口干',
    'beach-party': '海滩派对',
  } as Record<string, string>,

  // 材料分类翻译
  category: {
    spirit: '烈酒',
    whiskey: '威士忌',
    rum: '朗姆酒',
    brandy: '白兰地',
    liqueur: '利口酒',
    wine: '葡萄酒',
    mixer: '调酒辅料',
    garnish: '装饰物',
    bitters: '苦精',
  } as Record<string, string>,
};

// 口味 → 标签样式映射（多个页面共用）
export const tasteColorMap: Record<string, string> = {
  sweet: 'sweet', fruity: 'fruity', refreshing: 'refreshing',
  light: 'refreshing', citrus: 'fruity', floral: 'floral',
  herbal: 'herbal', bitter: 'bitter', creamy: 'creamy',
  tropical: 'fruity', sour: 'sour', strong: 'strong',
  smooth: 'creamy', elegant: 'floral', spiced: 'spiced',
  rich: 'strong', mint: 'refreshing', coffee: 'spiced',
  smoky: 'strong', spicy: 'spiced', warm: 'spiced',
  nutty: 'creamy', earthy: 'herbal', dry: 'bitter',
};

// 翻译辅助函数
export function translateBaseSpirit(spirit: string): string {
  return translations.baseSpirit[spirit] || spirit;
}

export function translateTaste(taste: string): string {
  return translations.taste[taste] || taste;
}

export function translateDifficulty(difficulty: string): string {
  return translations.difficulty[difficulty] || difficulty;
}

export function translateColor(color: string): string {
  return translations.color[color] || color;
}

export function translateOccasion(occasion: string): string {
  return translations.occasion[occasion] || occasion;
}

export function translateCategory(category: string): string {
  return translations.category[category] || category;
}

// 翻译口味数组
export function translateTastes(tastes: string[]): string[] {
  return tastes.map(t => translateTaste(t));
}

// 获取所有基酒选项（用于筛选）
export function getBaseSpiritOptions() {
  return [
    { value: 'all', label: '全部' },
    { value: 'whiskey', label: '威士忌' },
    { value: 'vodka', label: '伏特加' },
    { value: 'rum', label: '朗姆酒' },
    { value: 'gin', label: '金酒' },
    { value: 'tequila', label: '龙舌兰' },
    { value: 'brandy', label: '白兰地' },
    { value: 'champagne', label: '香槟' },
    { value: 'wine', label: '葡萄酒' },
    { value: 'mixed', label: '混合' },
    { value: 'none', label: '无酒精' },
  ];
}

// 获取所有口味选项（用于筛选）
export function getTasteOptions() {
  return [
    { value: 'refreshing', label: '清爽' },
    { value: 'strong', label: '烈性' },
    { value: 'sweet', label: '甜味' },
    { value: 'sour', label: '酸味' },
    { value: 'bitter', label: '苦味' },
    { value: 'fruity', label: '果味' },
    { value: 'creamy', label: '奶香' },
    { value: 'spicy', label: '辛辣' },
    { value: 'herbal', label: '草本' },
    { value: 'smoky', label: '烟熏' },
    { value: 'floral', label: '花香' },
    { value: 'tropical', label: '热带' },
    { value: 'coffee', label: '咖啡' },
    { value: 'citrus', label: '柑橘' },
  ];
}
