/**
 * 相似酒谱推荐算法 v2.0
 *
 * 综合多维度相似度计算，返回 top-N 最相似的鸡尾酒。
 * 支持"喜欢这个的人也喜欢"模式。
 *
 * 维度权重（总计 1.0）：
 *   基酒相似      0.20
 *   口味匹配      0.25
 *   颜色相似      0.08
 *   难度相近      0.07
 *   场合匹配      0.12
 *   配料重叠      0.15
 *   风格/标签匹配  0.13
 */

import cocktailsData from '../data/cocktails.json';
import { Cocktail, CocktailIngredient } from '../types/cocktail';

// ─────────────────────────── 类型定义 ───────────────────────────

interface Recommendation {
  name: string;
  nameEn: string;
  reason: string;
  confidence: number;
}

interface SimilarityBreakdown {
  baseSpirit: number;
  taste: number;
  color: number;
  difficulty: number;
  occasion: number;
  ingredients: number;
  style: number;
  total: number;
}

// ─────────────────────────── 权重配置 ───────────────────────────

const WEIGHTS = {
  baseSpirit:  0.20,
  taste:       0.25,
  color:       0.08,
  difficulty:  0.07,
  occasion:    0.12,
  ingredients: 0.15,
  style:       0.13,
} as const;

// ─────────────────────────── 基酒相似度矩阵 ───────────────────────────

/**
 * 基酒家族分组：同族 0.8，跨族但风味接近 0.3-0.5，完全不同 0.0
 */
const SPIRIT_FAMILIES: Record<string, string> = {
  // 烈酒-棕色
  whiskey: 'brown-spirit', bourbon: 'brown-spirit', scotch: 'brown-spirit',
  rye: 'brown-spirit', 'irish-whiskey': 'brown-spirit',
  brandy: 'brown-spirit', cognac: 'brown-spirit', armagnac: 'brown-spirit',
  // 烈酒-透明
  vodka: 'clear-spirit', gin: 'clear-spirit', aquavit: 'clear-spirit',
  // 烈酒-热带/甘蔗
  rum: 'cane-spirit', 'dark-rum': 'cane-spirit', 'white-rum': 'cane-spirit',
  cachaca: 'cane-spirit',
  // 烈酒-龙舌兰
  tequila: 'agave-spirit', mezcal: 'agave-spirit',
  // 利口酒
  liqueur: 'liqueur', 'orange-liqueur': 'liqueur', 'coffee-liqueur': 'liqueur',
  'cream-liqueur': 'liqueur', amaretto: 'liqueur', 'elderflower-liqueur': 'liqueur',
  // 苦味/开胃
  campari: 'bitter-aperitif', 'aperol': 'bitter-aperitif', vermouth: 'bitter-aperitif',
  // 气泡
  champagne: 'sparkling', prosecco: 'sparkling', 'cava': 'sparkling',
  sake: 'fermented',
};

/** 族间相似度矩阵（对称） */
const FAMILY_SIMILARITY: Record<string, Record<string, number>> = {
  'brown-spirit':  { 'brown-spirit': 1.0, 'clear-spirit': 0.3, 'cane-spirit': 0.5, 'agave-spirit': 0.4, 'liqueur': 0.3, 'bitter-aperitif': 0.3, 'sparkling': 0.1, 'fermented': 0.2 },
  'clear-spirit':  { 'brown-spirit': 0.3, 'clear-spirit': 1.0, 'cane-spirit': 0.3, 'agave-spirit': 0.3, 'liqueur': 0.4, 'bitter-aperitif': 0.4, 'sparkling': 0.2, 'fermented': 0.2 },
  'cane-spirit':   { 'brown-spirit': 0.5, 'clear-spirit': 0.3, 'cane-spirit': 1.0, 'agave-spirit': 0.4, 'liqueur': 0.3, 'bitter-aperitif': 0.2, 'sparkling': 0.1, 'fermented': 0.2 },
  'agave-spirit':  { 'brown-spirit': 0.4, 'clear-spirit': 0.3, 'cane-spirit': 0.4, 'agave-spirit': 1.0, 'liqueur': 0.2, 'bitter-aperitif': 0.2, 'sparkling': 0.1, 'fermented': 0.1 },
  'liqueur':       { 'brown-spirit': 0.3, 'clear-spirit': 0.4, 'cane-spirit': 0.3, 'agave-spirit': 0.2, 'liqueur': 1.0, 'bitter-aperitif': 0.4, 'sparkling': 0.3, 'fermented': 0.2 },
  'bitter-aperitif': { 'brown-spirit': 0.3, 'clear-spirit': 0.4, 'cane-spirit': 0.2, 'agave-spirit': 0.2, 'liqueur': 0.4, 'bitter-aperitif': 1.0, 'sparkling': 0.3, 'fermented': 0.2 },
  'sparkling':     { 'brown-spirit': 0.1, 'clear-spirit': 0.2, 'cane-spirit': 0.1, 'agave-spirit': 0.1, 'liqueur': 0.3, 'bitter-aperitif': 0.3, 'sparkling': 1.0, 'fermented': 0.3 },
  'fermented':     { 'brown-spirit': 0.2, 'clear-spirit': 0.2, 'cane-spirit': 0.2, 'agave-spirit': 0.1, 'liqueur': 0.2, 'bitter-aperitif': 0.2, 'sparkling': 0.3, 'fermented': 1.0 },
};

function getBaseSpiritSimilarity(a: string, b: string): number {
  if (a === b) return 1.0;
  const familyA = SPIRIT_FAMILIES[a] || a;
  const familyB = SPIRIT_FAMILIES[b] || b;
  if (familyA === familyB) return 0.8;
  return FAMILY_SIMILARITY[familyA]?.[familyB] ?? 0.0;
}

// ─────────────────────────── 口味相似度 ───────────────────────────

/**
 * 口味语义相似度：相似口味之间的部分匹配
 */
const TASTE_SYNONYMS: Record<string, string[]> = {
  refreshing: ['citrus', 'mint', 'soda', 'light'],
  sweet:      ['fruity', 'tropical', 'berry', 'creamy'],
  sour:       ['citrus', 'lime', 'lemon', 'tart'],
  bitter:     ['herbal', 'campari', 'amaro'],
  fruity:     ['sweet', 'tropical', 'berry', 'citrus'],
  tropical:   ['fruity', 'sweet', 'rum'],
  floral:     ['elderflower', 'rose', 'violet'],
  herbal:     ['bitter', 'botanical', 'mint', 'bitter'],
  creamy:     ['sweet', 'coffee', 'vanilla'],
  smoky:      ['peaty', 'mezcal', 'strong'],
  spicy:      ['ginger', 'cinnamon', 'pepper'],
  strong:     ['spirit-forward', 'boozy', 'smoky'],
  mint:       ['refreshing', 'herbal'],
  coffee:     ['creamy', 'espresso', 'mocha'],
  elegant:    ['floral', 'refined', 'champagne'],
};

function getTasteSimilarity(tasteA: string[], tasteB: string[]): number {
  if (tasteA.length === 0 || tasteB.length === 0) return 0;

  // 直接匹配
  const directOverlap = tasteA.filter(t => tasteB.includes(t)).length;
  const directScore = directOverlap / Math.max(tasteA.length, tasteB.length);

  // 语义相似匹配
  let semanticHits = 0;
  for (const a of tasteA) {
    const synonyms = TASTE_SYNONYMS[a] || [];
    if (tasteB.some(b => synonyms.includes(b))) semanticHits += 0.5;
  }
  for (const b of tasteB) {
    const synonyms = TASTE_SYNONYMS[b] || [];
    if (tasteA.some(a => synonyms.includes(a))) semanticHits += 0.5;
  }
  const semanticScore = Math.min(1, semanticHits / Math.max(tasteA.length, tasteB.length));

  return Math.min(1, directScore + semanticScore * 0.5);
}

// ─────────────────────────── 颜色相似度 ───────────────────────────

/**
 * 颜色空间近似（HSL 粗粒度映射）
 */
const COLOR_HUE: Record<string, { h: number; s: number; l: number }> = {
  clear:       { h: 0,   s: 0,   l: 100 },
  white:       { h: 50,  s: 10,  l: 95  },
  yellow:      { h: 50,  s: 90,  l: 60  },
  gold:        { h: 42,  s: 85,  l: 55  },
  amber:       { h: 35,  s: 80,  l: 45  },
  orange:      { h: 30,  s: 90,  l: 55  },
  pink:        { h: 340, s: 70,  l: 70  },
  red:         { h: 0,   s: 80,  l: 50  },
  'dark-red':  { h: 0,   s: 70,  l: 30  },
  purple:      { h: 280, s: 60,  l: 45  },
  blue:        { h: 220, s: 80,  l: 55  },
  green:       { h: 120, s: 60,  l: 45  },
  brown:       { h: 25,  s: 60,  l: 35  },
  black:       { h: 0,   s: 0,   l: 10  },
  cream:       { h: 40,  s: 30,  l: 85  },
};

function colorDistance(c1: string, c2: string): number {
  if (c1 === c2) return 0;
  const hsl1 = COLOR_HUE[c1];
  const hsl2 = COLOR_HUE[c2];
  if (!hsl1 || !hsl2) return 0.5; // 未知颜色给中性分

  // 色相环距离（最大 180）
  const hueDiff = Math.min(Math.abs(hsl1.h - hsl2.h), 360 - Math.abs(hsl1.h - hsl2.h));
  // 归一化到 0-1
  const hNorm = hueDiff / 180;
  const sNorm = Math.abs(hsl1.s - hsl2.s) / 100;
  const lNorm = Math.abs(hsl1.l - hsl2.l) / 100;

  // 加权欧氏距离
  const dist = Math.sqrt(hNorm * hNorm * 0.6 + sNorm * sNorm * 0.2 + lNorm * lNorm * 0.2);
  return Math.max(0, 1 - dist * 2); // 转为相似度
}

// ─────────────────────────── 难度相似度 ───────────────────────────

const DIFFICULTY_LEVEL: Record<string, number> = {
  beginner: 1, intermediate: 2, advanced: 3,
};

function getDifficultySimilarity(a: string, b: string): number {
  const da = DIFFICULTY_LEVEL[a] ?? 2;
  const db = DIFFICULTY_LEVEL[b] ?? 2;
  const diff = Math.abs(da - db);
  if (diff === 0) return 1.0;
  if (diff === 1) return 0.5;
  return 0.1;
}

// ─────────────────────────── 场合相似度 ───────────────────────────

const OCCASION_SYNONYMS: Record<string, string[]> = {
  summer:     ['beach', 'pool', 'outdoor', 'tropical'],
  winter:     ['cozy', 'fireside', 'warm', 'holiday'],
  formal:     ['dinner', 'elegant', 'sophisticated'],
  casual:     ['everyday', 'relaxed', 'home'],
  party:      ['celebration', 'birthday', 'gathering'],
  romantic:   ['date', 'evening', 'intimate'],
  aperitif:   ['before-dinner', 'light'],
  'after-dinner': ['digestif', 'dessert'],
  brunch:     ['morning', 'light'],
};

function getOccasionSimilarity(occA: string[], occB: string[]): number {
  if (occA.length === 0 || occB.length === 0) return 0;

  const directOverlap = occA.filter(o => occB.includes(o)).length;
  const directScore = directOverlap / Math.max(occA.length, occB.length);

  let semanticHits = 0;
  for (const a of occA) {
    const syns = OCCASION_SYNONYMS[a] || [];
    if (occB.some(b => syns.includes(b))) semanticHits += 0.5;
  }
  const semanticScore = Math.min(1, semanticHits / Math.max(occA.length, occB.length));

  return Math.min(1, directScore + semanticScore * 0.5);
}

// ─────────────────────────── 配料相似度 ───────────────────────────

/**
 * 配料相似度：基于 ingredient id 的 Jaccard 系数，辅以类别分组
 */
const INGREDIENT_CATEGORIES: Record<string, string> = {
  // 基酒
  'white-rum': 'spirit', 'dark-rum': 'spirit', bourbon: 'spirit', whiskey: 'spirit',
  gin: 'spirit', vodka: 'spirit', tequila: 'spirit', mezcal: 'spirit',
  brandy: 'spirit', cognac: 'spirit', scotch: 'spirit', sake: 'spirit',
  'champagne': 'spirit', prosecco: 'spirit',
  // 柑橘
  'lime-juice': 'citrus', 'lemon-juice': 'citrus', 'orange-juice': 'citrus',
  'grapefruit-juice': 'citrus', 'lime': 'citrus', 'lemon': 'citrus', 'orange-peel': 'citrus',
  // 甜味剂
  sugar: 'sweetener', 'simple-syrup': 'sweetener', 'honey': 'sweetener',
  'agave-syrup': 'sweetener', 'demerara-sugar': 'sweetener', 'orgeat': 'sweetener',
  'grenadine': 'sweetener', 'maple-syrup': 'sweetener',
  // 苦味/开胃
  campari: 'bitter', vermouth: 'bitter', bitters: 'bitter', 'aperol': 'bitter',
  // 利口酒
  'triple-sec': 'liqueur', 'cointreau': 'liqueur', 'grand-marnier': 'liqueur',
  'kahlua': 'liqueur', 'baileys': 'liqueur', 'amaretto': 'liqueur',
  'elderflower-liqueur': 'liqueur', 'maraschino': 'liqueur', 'chartreuse': 'liqueur',
  'creme-de-cacao': 'liqueur', 'creme-de-violette': 'liqueur', 'st-germain': 'liqueur',
  // 碳酸
  soda: 'carbonated', 'tonic': 'carbonated', 'ginger-ale': 'carbonated',
  'ginger-beer': 'carbonated', 'cola': 'carbonated',
  // 奶制品
  cream: 'dairy', 'milk': 'dairy', 'ice-cream': 'dairy',
  // 香料/草本
  mint: 'herb', basil: 'herb', rosemary: 'herb', 'thyme': 'herb',
  'cinnamon': 'spice', 'nutmeg': 'spice', 'clove': 'spice', 'ginger': 'spice',
  // 咖啡/茶
  espresso: 'coffee', 'coffee': 'coffee', 'tea': 'tea',
};

function getIngredientSimilarity(ingA: CocktailIngredient[], ingB: CocktailIngredient[]): number {
  if (ingA.length === 0 || ingB.length === 0) return 0;

  const idsA = new Set(ingA.map(i => i.id));
  const idsB = new Set(ingB.map(i => i.id));
  const allIds = new Set([...idsA, ...idsB]);

  // Jaccard
  let intersection = 0;
  for (const id of idsA) {
    if (idsB.has(id)) intersection++;
  }
  const jaccard = allIds.size > 0 ? intersection / allIds.size : 0;

  // 类别匹配
  const catsA = new Set(ingA.map(i => INGREDIENT_CATEGORIES[i.id]).filter(Boolean));
  const catsB = new Set(ingB.map(i => INGREDIENT_CATEGORIES[i.id]).filter(Boolean));
  const allCats = new Set([...catsA, ...catsB]);
  let catIntersection = 0;
  for (const cat of catsA) {
    if (catsB.has(cat)) catIntersection++;
  }
  const catJaccard = allCats.size > 0 ? catIntersection / allCats.size : 0;

  return jaccard * 0.7 + catJaccard * 0.3;
}

// ─────────────────────────── 风格/标签相似度 ───────────────────────────

const TAG_SYNONYMS: Record<string, string[]> = {
  '经典': ['IBA', '传统', 'classic'],
  '热带': ['tropical', '夏日', '海滩'],
  '清爽': ['冰爽', '解渴', '清凉'],
  '烈性': ['strong', '硬核', '烈酒'],
  '果味': ['fruity', '水果'],
  '优雅': ['elegant', '高级', '精致'],
  '花香': ['floral', '花'],
  '草本': ['herbal', '植物'],
  '创意': ['创新', 'modern', '新式'],
};

function getStyleSimilarity(tagsA: string[], tagsB: string[]): number {
  if (tagsA.length === 0 || tagsB.length === 0) return 0;

  const directOverlap = tagsA.filter(t => tagsB.includes(t)).length;
  const directScore = directOverlap / Math.max(tagsA.length, tagsB.length);

  let semanticHits = 0;
  for (const a of tagsA) {
    const syns = TAG_SYNONYMS[a] || [];
    if (tagsB.some(b => syns.includes(b))) semanticHits += 0.5;
  }
  const semanticScore = Math.min(1, semanticHits / Math.max(tagsA.length, tagsB.length));

  return Math.min(1, directScore + semanticScore * 0.5);
}

// ─────────────────────────── 综合相似度计算 ───────────────────────────

/**
 * 计算两杯鸡尾酒的综合相似度，返回各维度分数和总分。
 */
export function calculateSimilarity(a: Cocktail, b: Cocktail): SimilarityBreakdown {
  const baseSpirit  = getBaseSpiritSimilarity(a.baseSpirit, b.baseSpirit);
  const taste       = getTasteSimilarity(a.taste, b.taste);
  const color       = colorDistance(a.color, b.color);
  const difficulty  = getDifficultySimilarity(a.difficulty, b.difficulty);
  const occasion    = getOccasionSimilarity(a.occasion || [], b.occasion || []);
  const ingredients = getIngredientSimilarity(a.ingredients, b.ingredients);
  const style       = getStyleSimilarity(a.tags || [], b.tags || []);

  const total =
    baseSpirit  * WEIGHTS.baseSpirit  +
    taste       * WEIGHTS.taste       +
    color       * WEIGHTS.color       +
    difficulty  * WEIGHTS.difficulty  +
    occasion    * WEIGHTS.occasion    +
    ingredients * WEIGHTS.ingredients +
    style       * WEIGHTS.style;

  return { baseSpirit, taste, color, difficulty, occasion, ingredients, style, total };
}

// ─────────────────────────── 推荐理由生成 ───────────────────────────

const TASTE_CN: Record<string, string> = {
  sweet: '甜', sour: '酸', bitter: '苦', refreshing: '清爽', fruity: '果味',
  floral: '花香', herbal: '草本', strong: '浓郁', creamy: '奶香', tropical: '热带',
  smoky: '烟熏', spicy: '辛辣', mint: '薄荷', coffee: '咖啡', elegant: '优雅',
  light: '轻盈', citrus: '柑橘',
};

const SPIRIT_CN: Record<string, string> = {
  gin: '金酒', rum: '朗姆酒', 'white-rum': '白朗姆', 'dark-rum': '黑朗姆',
  whiskey: '威士忌', bourbon: '波本', scotch: '苏格兰威士忌', rye: '黑麦威士忌',
  vodka: '伏特加', tequila: '龙舌兰', mezcal: '梅斯卡尔',
  brandy: '白兰地', cognac: '干邑', sake: '清酒',
  champagne: '香槟', prosecco: '普罗塞克',
};

function generateReason(target: Cocktail, candidate: Cocktail, breakdown: SimilarityBreakdown): string {
  const sharedTaste = candidate.taste.filter(t => target.taste.includes(t))
    .map(t => TASTE_CN[t] || t);
  const sameBase = candidate.baseSpirit === target.baseSpirit;
  const sharedIngredients = candidate.ingredients
    .filter(i => target.ingredients.some(ti => ti.id === i.id))
    .map(i => i.name);
  const sharedTags = (candidate.tags || []).filter(t => (target.tags || []).includes(t));
  const sameColor = candidate.color === target.color;

  // 高相似度（>0.7）：强调多种共同点
  if (breakdown.total > 0.7) {
    if (sharedTaste.length >= 2 && sameBase) {
      return `跟${target.name}一样用${SPIRIT_CN[target.baseSpirit] || target.baseSpirit}做基酒，都有${sharedTaste.join('和')}的风味，口感非常接近`;
    }
    if (sharedTaste.length >= 2) {
      return `同样有${sharedTaste.join('和')}的风味，喜欢${target.name}的话这款也别错过`;
    }
  }

  // 中等相似度（0.4-0.7）：强调单一显著共同点
  if (sharedTaste.length >= 2) {
    return `都有${sharedTaste.join('和')}的感觉，风格相近但各有特色`;
  }
  if (sharedTaste.length === 1 && sameBase) {
    return `同样是${SPIRIT_CN[candidate.baseSpirit] || candidate.baseSpirit}基酒，带有${sharedTaste[0]}的口感，值得一试`;
  }
  if (sameBase && sharedIngredients.length >= 2) {
    return `基酒相同，还共享${sharedIngredients.slice(0, 2).join('和')}这些配料，做法和风味都有相通之处`;
  }
  if (sameBase) {
    return `同样以${SPIRIT_CN[candidate.baseSpirit] || candidate.baseSpirit}为基酒，可以感受不同配方带来的风味差异`;
  }
  if (sharedTaste.length === 1) {
    return `跟${target.name}一样有${sharedTaste[0]}的感觉，但风格不同，换个方向探索`;
  }
  if (sameColor && sharedTags.length > 0) {
    return `色调相似，而且都是${sharedTags[0]}风格，视觉和口感都有呼应`;
  }

  // 低相似度（<0.4）
  return `风格不同但同样精彩，喜欢${target.name}的你可能会有新发现`;
}

// ─────────────────────────── 主入口：相似推荐 ───────────────────────────

/**
 * 获取与指定鸡尾酒最相似的 top-N 鸡尾酒。
 *
 * @param cocktailId  目标鸡尾酒 id
 * @param limit       返回数量（默认 5）
 * @returns           按相似度降序排列的推荐列表
 */
export function getSimilarCocktailsV2(cocktailId: string, limit: number = 5): Recommendation[] {
  const cocktails = cocktailsData as Cocktail[];
  const target = cocktails.find(c => c.id === cocktailId);
  if (!target) return [];

  const scored = cocktails
    .filter(c => c.id !== cocktailId)
    .map(c => ({ cocktail: c, breakdown: calculateSimilarity(target, c) }))
    .filter(s => s.breakdown.total > 0.05)
    .sort((a, b) => b.breakdown.total - a.breakdown.total)
    .slice(0, limit);

  if (scored.length === 0) {
    // 无相似结果，返回随机推荐
    return cocktails
      .filter(c => c.id !== cocktailId)
      .sort(() => 0.5 - Math.random())
      .slice(0, limit)
      .map(c => ({
        name: c.name,
        nameEn: c.nameEn,
        reason: `跟${target.name}风格不同但同样值得一试`,
        confidence: 0.5,
      }));
  }

  return scored.map(({ cocktail: c, breakdown }) => ({
    name: c.name,
    nameEn: c.nameEn,
    reason: generateReason(target, c, breakdown),
    confidence: Math.round(breakdown.total * 100) / 100,
  }));
}

// ─────────────────────────── "喜欢这个的人也喜欢" 模式 ───────────────────────────

/**
 * 基于多杯酒的偏好画像，推荐用户可能喜欢的鸡尾酒。
 *
 * @param likedIds  用户喜欢的鸡尾酒 id 列表
 * @param limit     返回数量（默认 5）
 * @returns         综合推荐列表
 */
export function getRecommendationsForLikes(likedIds: string[], limit: number = 5): Recommendation[] {
  const cocktails = cocktailsData as Cocktail[];
  const liked = cocktails.filter(c => likedIds.includes(c.id));
  if (liked.length === 0) return [];

  // 对每杯未选中的酒，计算与所有 liked 酒的平均相似度
  const candidates = cocktails
    .filter(c => !likedIds.includes(c.id))
    .map(c => {
      const similarities = liked.map(l => calculateSimilarity(l, c));
      const avgScore = similarities.reduce((sum, s) => sum + s.total, 0) / similarities.length;

      // 计算与 liked 集合的多样性加分（如果与某杯 liked 特别像，加分）
      const maxScore = Math.max(...similarities.map(s => s.total));
      const diversityBonus = maxScore > 0.7 ? 0.05 : 0;

      return { cocktail: c, score: avgScore + diversityBonus };
    })
    .filter(s => s.score > 0.1)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);

  if (candidates.length === 0) {
    return cocktails
      .filter(c => !likedIds.includes(c.id))
      .sort(() => 0.5 - Math.random())
      .slice(0, limit)
      .map(c => ({
        name: c.name,
        nameEn: c.nameEn,
        reason: '根据你的口味探索新风格',
        confidence: 0.5,
      }));
  }

  // 构建虚拟"画像鸡尾酒"用于理由生成
  const profileCocktail: Cocktail = {
    id: '__profile__',
    name: '你的口味偏好',
    nameEn: 'Your Taste Profile',
    baseSpirit: mostCommon(liked.map(c => c.baseSpirit)),
    taste: topN(liked.flatMap(c => c.taste), 3),
    color: mostCommon(liked.map(c => c.color)),
    difficulty: mostCommon(liked.map(c => c.difficulty)) as any,
    occasion: topN(liked.flatMap(c => c.occasion || []), 3),
    ingredients: [],
    instructions: [],
    variations: [],
    image: '',
    tags: topN(liked.flatMap(c => c.tags || []), 4),
  };

  return candidates.map(({ cocktail: c, score }) => ({
    name: c.name,
    nameEn: c.nameEn,
    reason: generateLikeReason(liked, c, score),
    confidence: Math.round(Math.min(0.98, score) * 100) / 100,
  }));
}

function generateLikeReason(liked: Cocktail[], candidate: Cocktail, score: number): string {
  const likedNames = liked.map(c => c.name);
  const sharedTaste = candidate.taste
    .filter(t => liked.some(c => c.taste.includes(t)))
    .map(t => TASTE_CN[t] || t);
  const sharedBase = liked.filter(c => c.baseSpirit === candidate.baseSpirit);

  if (score > 0.7) {
    if (sharedTaste.length >= 2) {
      return `跟你喜欢的${likedNames[0]}等酒一样有${sharedTaste.join('和')}的风味，你一定会爱上它`;
    }
    if (sharedBase.length > 0) {
      return `同样以${SPIRIT_CN[candidate.baseSpirit] || candidate.baseSpirit}为基酒，和你喜欢的${sharedBase[0].name}风格相近`;
    }
  }

  if (sharedTaste.length > 0) {
    return `有你喜欢的${sharedTaste[0]}风味，同时带来新的味觉体验`;
  }
  if (sharedBase.length > 0) {
    return `同样是${SPIRIT_CN[candidate.baseSpirit] || candidate.baseSpirit}基酒，换个配方试试看`;
  }
  return `跟你喜欢的几款酒风格互补，值得探索`;
}

// ─────────────────────────── 工具函数 ───────────────────────────

function mostCommon<T>(arr: T[]): T {
  if (arr.length === 0) throw new Error('mostCommon requires a non-empty array');
  const counts = new Map<T, number>();
  for (const item of arr) counts.set(item, (counts.get(item) || 0) + 1);
  let best = arr[0];
  let bestCount = 0;
  for (const [item, count] of counts) {
    if (count > bestCount) { best = item; bestCount = count; }
  }
  return best;
}

function topN<T>(arr: T[], n: number): T[] {
  const counts = new Map<T, number>();
  for (const item of arr) counts.set(item, (counts.get(item) || 0) + 1);
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, n)
    .map(([item]) => item);
}

// ─────────────────────────── 权重自定义接口 ───────────────────────────

/**
 * 允许外部覆盖默认权重配置。
 */
export function setWeights(custom: Partial<typeof WEIGHTS>): void {
  Object.assign(WEIGHTS, custom);
}

/**
 * 获取当前权重配置（只读副本）。
 */
export function getWeights(): Readonly<typeof WEIGHTS> {
  return { ...WEIGHTS };
}
