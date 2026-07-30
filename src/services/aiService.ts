import cocktailsData from '../data/cocktails.json';
import { Cocktail } from '../types/cocktail';
import { getSimilarCocktailsV2, getRecommendationsForLikes } from './recommendation-algorithm';

const API_KEY = process.env.REACT_APP_MIMO_API_KEY || '';
const API_ENDPOINT = process.env.REACT_APP_MIMO_API_ENDPOINT || 'https://api.mimo.com/v1/chat/completions';

interface Recommendation {
  name: string;
  nameEn: string;
  reason: string;
  confidence: number;
}

function getCocktailsContext(): string {
  const cocktails = cocktailsData as Cocktail[];
  return cocktails
    .map(c => `${c.name}|${c.nameEn}|${c.baseSpirit}|${c.taste.join(',')}|${c.description || ''}|${c.aroma || ''}|${c.tasteDesc || ''}|${c.scene || ''}`)
    .join('\n');
}

function parseAIResponse(response: string): Recommendation[] {
  try {
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      if (parsed.recommendations && Array.isArray(parsed.recommendations)) {
        return parsed.recommendations
          .filter((r: any) => r.name && r.reason)
          .map((r: any) => ({
            name: r.name,
            nameEn: r.nameEn || r.name_en || findNameEn(r.name),
            reason: r.reason,
            confidence: Math.max(0.65, Math.min(r.confidence || 0.75, 0.98)),
          }));
      }
    }
  } catch (e) {
    console.error('Failed to parse AI response:', e);
  }
  return [];
}

function findNameEn(name: string): string {
  const cocktails = cocktailsData as Cocktail[];
  const found = cocktails.find(c => c.name === name);
  return found ? found.nameEn : '';
}

async function callAI(prompt: string): Promise<Recommendation[]> {
  const cocktailsContext = getCocktailsContext();

  const systemPrompt = `你是小调，一个热爱调酒的朋友。你说话很自然，像在跟好朋友聊天一样。

你的酒单：
${cocktailsContext}

用户会告诉你他的心情、口味偏好或者场景。你需要推荐3-5款酒。

返回JSON格式：
{"recommendations":[{"name":"酒名","nameEn":"英文名","reason":"推荐理由","confidence":0.85}]}

推荐理由的要求：
- 像朋友在聊天，不要像广告词
- 说人话，比如"这款甜甜的，心情不好喝它准没错"而不是"口感甜美，适合放松"
- 可以提到酒的特点，但要用生活化的语言
- 可以加点小幽默或者关心的话
- 不要每次都用同样的句式，要变化
- 举个好的例子："今天辛苦了吧？来杯爱尔兰咖啡，热热的咖啡加威士忌，奶油浮在上面，喝一口整个人都暖了"

注意：必须从酒单里选真实存在的酒！`;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    const response = await fetch(API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: 'mimo-v2.5-pro',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: prompt },
        ],
        temperature: 0.9,
        max_tokens: 600,
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    if (!content) return [];
    const results = parseAIResponse(content);

    if (results.length >= 3) {
      return results.slice(0, 5);
    }
    return results;
  } catch (error) {
    console.error('AI API call failed:', error);
    return [];
  }
}

// 本地智能推荐 - 更有人情味的理由
function getSmartLocalRecommendation(userInput: string): Recommendation[] {
  const cocktails = cocktailsData as Cocktail[];
  const input = userInput.toLowerCase();

  const moodMap: Record<string, string[]> = {
    '放松': ['refreshing', 'light', 'citrus', 'mint', 'soda'],
    '活力': ['strong', 'spicy', 'citrus'],
    '浪漫': ['floral', 'sweet', 'elegant', 'champagne', 'pink'],
    '忧郁': ['sweet', 'creamy', 'coffee', 'warm'],
    '开心': ['fruity', 'tropical', 'sweet', 'fun'],
    '疲惫': ['coffee', 'espresso', 'strong'],
    '清爽': ['refreshing', 'citrus', 'mint', 'soda'],
    '温暖': ['warm', 'spiced', 'coffee', 'whiskey'],
    '庆祝': ['champagne', 'sparkling', 'elegant'],
    '约会': ['romantic', 'elegant', 'champagne', 'floral'],
    '派对': ['party', 'fun', 'strong'],
    '夏日': ['summer', 'tropical', 'refreshing'],
    '冬日': ['warm', 'spiced', 'coffee'],
  };

  const tasteMap: Record<string, string[]> = {
    '甜': ['sweet', 'fruity', 'creamy'],
    '酸': ['sour', 'citrus', 'lime', 'lemon'],
    '苦': ['bitter', 'herbal', 'campari'],
    '辣': ['spicy', 'ginger'],
    '烟熏': ['smoky', 'peaty'],
    '花香': ['floral', 'elderflower', 'rose'],
    '热带': ['tropical', 'rum', 'pineapple'],
    '咖啡': ['coffee', 'espresso'],
    '奶油': ['creamy', 'cream'],
    '水果': ['fruity', 'berry', 'citrus'],
    '草本': ['herbal', 'botanical', 'mint'],
  };

  const matchedTags: string[] = [];

  for (const [key, tags] of Object.entries(moodMap)) {
    if (input.includes(key)) matchedTags.push(...tags);
  }
  for (const [key, tags] of Object.entries(tasteMap)) {
    if (input.includes(key)) matchedTags.push(...tags);
  }

  const scored = cocktails.map(cocktail => {
    let score = 0;
    const cocktailText = [
      cocktail.name,
      cocktail.nameEn,
      ...cocktail.taste,
      cocktail.baseSpirit,
      ...cocktail.tags,
      cocktail.description || '',
      cocktail.tasteDesc || '',
      cocktail.scene || '',
    ].join(' ').toLowerCase();

    const words = input.split(/[\s,，、]+/).filter(w => w.length > 1);
    for (const word of words) {
      if (cocktailText.includes(word)) score += 2;
    }

    for (const tag of matchedTags) {
      if (cocktailText.includes(tag)) score += 1;
    }

    return { cocktail, score };
  });

  return scored
    .filter(s => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map((s, index) => ({
      name: s.cocktail.name,
      nameEn: s.cocktail.nameEn,
      reason: generateHumanReason(s.cocktail, matchedTags, input, index),
      confidence: Math.max(0.7, 0.92 - index * 0.04),
    }));
}

// 生成有人情味的推荐理由 - 结合具体鸡尾酒特征
function generateHumanReason(cocktail: Cocktail, tags: string[], input: string, index: number): string {
  const name = cocktail.name;
  const taste = cocktail.taste || [];
  const ingredients = (cocktail.ingredients || []).map(i => i.name);
  const desc = cocktail.tasteDesc || '';
  const aroma = cocktail.aroma || '';

  // 提取鸡尾酒的关键特征用于生成理由
  const hasTaste = (t: string) => taste.includes(t);
  const mainIngredient = ingredients[0] || '';
  const flavorWords = desc.length > 10 ? desc.slice(0, 30) : '';

  // 根据心情 + 鸡尾酒特征组合生成理由
  if (input.includes('放松') || input.includes('累') || input.includes('辛苦')) {
    const pool = [
      `今天累了吧？${name}里${mainIngredient}的香气能让你整个人松下来，慢慢喝，不着急`,
      `辛苦一天了，来杯${name}犒劳自己${hasTaste('sweet') ? '，甜甜的味道最治愈' : '，它的口感会让你忘记烦恼'}`,
      `${name}不烈，${hasTaste('refreshing') ? '清爽解压' : '温润舒服'}，发发呆的时候喝刚刚好`,
      `累了就对自己好一点，${name}${flavorWords ? '那' + flavorWords + '的感觉' : '的味道'}真的很治愈`,
    ];
    return pool[index % pool.length];
  }

  if (input.includes('开心') || input.includes('高兴') || input.includes('庆祝')) {
    const pool = [
      `心情好就要喝点好的！${name}${hasTaste('fruity') ? '果香四溢' : '味道丰富'}，配得上你的好心情`,
      `开心的时候喝${name}，${hasTaste('bubbly') ? '气泡在嘴里跳舞的感觉' : '会让这份快乐更有仪式感'}`,
      `好事值得庆祝，${name}就是那种让人嘴角上扬的酒`,
      `来，干一杯${name}！${hasTaste('tropical') ? '热带风情配好心情，完美' : '好心情配好酒，完美'}`,
    ];
    return pool[index % pool.length];
  }

  if (input.includes('浪漫') || input.includes('约会') || input.includes('喜欢')) {
    const pool = [
      `${name}${hasTaste('floral') ? '带着花香' : '口感优雅'}，不会太烈，很适合慢慢聊、慢慢喝`,
      `约会选${name}准没错，${hasTaste('sweet') ? '甜甜的味道' : '它的味道'}和氛围都很到位`,
      `${name}${aroma ? '闻起来' + aroma.slice(0, 15) : '有种说不出的魅力'}，就像好的约会一样让人回味`,
      `浪漫的夜晚需要一杯好酒，${name}会让这个时刻更特别`,
    ];
    return pool[index % pool.length];
  }

  if (input.includes('忧郁') || input.includes('难过') || input.includes('伤心')) {
    const pool = [
      `心情不好的时候，${name}${hasTaste('sweet') ? '的甜味能给你一点安慰' : '的温暖能给你一点力量'}`,
      `来杯${name}吧，有时候一杯好酒就是最好的陪伴`,
      `难过的时候不用想太多，喝杯${name}，让${hasTaste('creamy') ? '奶油般的口感' : '它的味道'}填满思绪`,
      `${name}不会解决烦恼，但${hasTaste('strong') ? '那一口烈劲' : '喝着它'}能让你暂时放下，好好休息一下`,
    ];
    return pool[index % pool.length];
  }

  if (input.includes('夏日') || input.includes('热') || input.includes('凉')) {
    const pool = [
      `大热天的，${name}${hasTaste('refreshing') ? '清爽解渴' : '冰冰凉凉'}，一口下去透心凉`,
      `夏天就该喝${name}，${hasTaste('citrus') ? '柑橘的酸爽' : '冰凉的口感'}比空调还舒服`,
      `这么热的天，来杯${name}降降温，${hasTaste('mint') ? '薄荷的凉意' : '保证让你精神一振'}`,
      `${name}是夏天的味道，喝着它${hasTaste('tropical') ? '像在海边度假' : '感觉整个人都活过来了'}`,
    ];
    return pool[index % pool.length];
  }

  if (input.includes('温暖') || input.includes('冬') || input.includes('冷')) {
    const pool = [
      `天冷了，${name}${hasTaste('spiced') ? '带着香料的暖意' : '暖暖的'}，喝下去从胃暖到心`,
      `冬天的夜晚，一杯${name}就是最好的壁炉`,
      `冷天就要喝点有温度的，${name}${ingredients.length > 2 ? '里' + ingredients[0] + '和' + ingredients[1] : ''}刚刚好`,
      `${name}的温暖能驱走寒意，让你整个人都舒服起来`,
    ];
    return pool[index % pool.length];
  }

  if (input.includes('派对') || input.includes('聚会') || input.includes('嗨')) {
    const pool = [
      `派对必备！${name}${hasTaste('strong') ? '劲儿够大' : '味道好'}，气氛也到位`,
      `聚会喝${name}，${hasTaste('fruity') ? '果味讨喜' : '大家都开心'}，气氛瞬间就起来了`,
      `${name}是派对的灵魂，喝着它聊天特别有感觉`,
      `今晚就靠${name}了，${hasTaste('bubbly') ? '气泡升腾的感觉' : '保证让你的派对更精彩'}`,
    ];
    return pool[index % pool.length];
  }

  // 根据口味 + 鸡尾酒具体特征生成
  if (tags.includes('sweet') || tags.includes('fruity')) {
    const pool = [
      `喜欢甜的？${name}正合适，${hasTaste('fruity') ? '果香自然' : '甜而不腻'}，喝完还想再来一杯`,
      `${name}${hasTaste('tropical') ? '有热带水果的甜' : '的甜味很自然'}，不会太腻，放心喝`,
      `甜党必试${name}，${hasTaste('berry') ? '浆果的香气' : '它的果香'}会让你爱上它`,
      `${name}甜甜的，${hasTaste('floral') ? '还带着花香' : '像恋爱的味道'}，值得一试`,
    ];
    return pool[index % pool.length];
  }

  if (tags.includes('bitter') || tags.includes('herbal')) {
    const pool = [
      `喜欢苦味的你一定会爱上${name}，${hasTaste('herbal') ? '草本的层次感' : '它的层次感'}很丰富`,
      `${name}的苦味很有深度，${ingredients.length > 1 ? '里头' + ingredients[0] + '和' + ingredients[1] + '的搭配' : '越喝越有味道'}`,
      `苦中带甜，${name}就像人生，需要慢慢品味`,
      `${name}是懂酒的人的选择，它的复杂度值得细细品味`,
    ];
    return pool[index % pool.length];
  }

  if (tags.includes('refreshing') || tags.includes('citrus')) {
    const pool = [
      `${name}${hasTaste('citrus') ? '的柑橘香气' : '清爽解腻'}，喝完感觉整个人都精神了`,
      `想要清爽感？${name}${hasTaste('mint') ? '薄荷的凉意' : '的酸爽'}绝对让你满意`,
      `${name}就像一阵清风，${hasTaste('sour') ? '酸酸的' : '喝下去'}舒服极了`,
      `提神醒脑选${name}，${hasTaste('citrus') ? '柠檬的香气' : '保证让你精神焕发'}`,
    ];
    return pool[index % pool.length];
  }

  if (tags.includes('coffee') || tags.includes('espresso')) {
    const pool = [
      `咖啡爱好者必试${name}，${ingredients[0] || '咖啡'}的醇香和酒完美融合`,
      `${name}是成年人的提神饮料，既有咖啡香又有酒香`,
      `喜欢咖啡的话，${name}会让你惊喜，它的咖啡味很正`,
      `${name}把咖啡和酒的优点都结合了，喝一口就上瘾`,
    ];
    return pool[index % pool.length];
  }

  if (tags.includes('tropical') || tags.includes('rum')) {
    const pool = [
      `${name}有热带的感觉，${hasTaste('fruity') ? '果香四溢' : '喝着它像在海边度假'}`,
      `想感受热带风情？${name}能把你带到海岛上去`,
      `${name}的味道很夏天，${hasTaste('pineapple') ? '菠萝的甜' : '让人心情变好'}`,
      `来杯${name}，假装自己在巴厘岛，享受当下`,
    ];
    return pool[index % pool.length];
  }

  if (tags.includes('strong') || tags.includes('spirit-forward')) {
    const pool = [
      `想要点劲儿？${name}${mainIngredient ? '里' + mainIngredient + '的力道' : '不会让你失望'}，但记得慢慢喝`,
      `${name}酒体饱满，适合懂酒的人，慢慢品味它的层次`,
      `老手都爱${name}，它的复杂度和深度值得细细品味`,
      `${name}是硬核之选，喝它需要一点勇气，但回报很大`,
    ];
    return pool[index % pool.length];
  }

  // 通用理由 - 结合鸡尾酒特征
  const pool = [
    `${name}是经典中的经典，${hasTaste('refreshing') ? '清爽的口感' : '喝过就知道为什么大家都爱它'}`,
    `试试${name}吧，${desc ? '那' + desc.slice(0, 20) : '它的味道'}会让你想再来一杯`,
    `${name}很值得一试，${ingredients.length > 2 ? '多种原料的搭配' : '它的风味组合'}很独特`,
    `${name}是那种喝一次就会记住的酒，推荐你试试`,
  ];
  return pool[index % pool.length];
}

export async function getMoodBasedRecommendation(mood: string): Promise<string> {
  const prompt = `我现在心情是"${mood}"，想喝点酒。`;
  let recommendations = await callAI(prompt);

  if (recommendations.length < 3) {
    const localResults = getSmartLocalRecommendation(mood);
    recommendations = [...recommendations, ...localResults].slice(0, 5);
  }

  if (recommendations.length === 0) {
    recommendations = getRandomRecommendation();
  }

  return JSON.stringify({ recommendations });
}

export async function getKeywordBasedRecommendation(keywords: string[]): Promise<string> {
  const keywordStr = keywords.join('、');
  const prompt = `我喜欢${keywordStr}这些口味。`;
  let recommendations = await callAI(prompt);

  if (recommendations.length < 3) {
    const localResults = getSmartLocalRecommendation(keywordStr);
    recommendations = [...recommendations, ...localResults].slice(0, 5);
  }

  if (recommendations.length === 0) {
    recommendations = getRandomRecommendation();
  }

  return JSON.stringify({ recommendations });
}

export async function getSceneBasedRecommendation(scene: string): Promise<string> {
  const prompt = `我准备在"${scene}"的场合喝酒。`;
  let recommendations = await callAI(prompt);

  if (recommendations.length < 3) {
    const localResults = getSmartLocalRecommendation(scene);
    recommendations = [...recommendations, ...localResults].slice(0, 5);
  }

  if (recommendations.length === 0) {
    recommendations = getRandomRecommendation();
  }

  return JSON.stringify({ recommendations });
}

export async function getFreeRecommendation(userInput: string): Promise<string> {
  let recommendations = await callAI(userInput);

  if (recommendations.length < 3) {
    const localResults = getSmartLocalRecommendation(userInput);
    recommendations = [...recommendations, ...localResults].slice(0, 5);
  }

  if (recommendations.length === 0) {
    recommendations = getRandomRecommendation();
  }

  return JSON.stringify({ recommendations });
}

export function getIngredientBasedRecommendation(ingredientIds: string[]): Recommendation[] {
  const cocktails = cocktailsData as Cocktail[];

  const possible = cocktails.filter(cocktail =>
    cocktail.ingredients.every(i => ingredientIds.includes(i.id))
  );

  if (possible.length > 0) {
    return possible.slice(0, 5).map((c, i) => ({
      name: c.name,
      nameEn: c.nameEn,
      reason: [
        `太棒了，材料都齐了！马上就能喝到${c.name}了`,
        `你酒柜里的材料刚好够调${c.name}，现在就动手吧`,
        `${c.name}的所有材料你都有，这就是缘分啊，来一杯？`,
        `材料齐全，${c.name}在向你招手`,
        `完美！你的酒柜可以调${c.name}了，要不要试试？`,
      ][i % 5],
      confidence: 0.92,
    }));
  }

  const partial = cocktails
    .map(cocktail => {
      const matched = cocktail.ingredients.filter(i => ingredientIds.includes(i.id)).length;
      const total = cocktail.ingredients.length;
      return { cocktail, ratio: matched / total, matched, total };
    })
    .filter(item => item.ratio >= 0.4)
    .sort((a, b) => b.ratio - a.ratio)
    .slice(0, 5);

  return partial.map((item, i) => ({
    name: item.cocktail.name,
    nameEn: item.cocktail.nameEn,
    reason: item.ratio >= 0.8
      ? `就差一点点了！再买${item.total - item.matched}种材料就能调${item.cocktail.name}了`
      : `你已经有${item.matched}种材料了，离${item.cocktail.name}不远了，继续加油`,
    confidence: 0.5 + item.ratio * 0.4,
  }));
}

// 根据风味相似度推荐鸡尾酒（v2 多维度算法）
export function getSimilarCocktails(cocktailId: string, limit: number = 5): Recommendation[] {
  return getSimilarCocktailsV2(cocktailId, limit);
}

// "喜欢这个的人也喜欢"推荐
export function getRecommendationsForLikesService(likedIds: string[], limit: number = 5): Recommendation[] {
  return getRecommendationsForLikes(likedIds, limit);
}

function translateBaseSpirit(spirit: string): string {
  const map: Record<string, string> = {
    gin: '金酒', rum: '朗姆酒', whiskey: '威士忌', vodka: '伏特加',
    tequila: '龙舌兰', brandy: '白兰地', bourbon: '波本', scotch: '苏格兰威士忌',
    mezcal: '梅斯卡尔', cognac: '干邑', sake: '清酒', champagne: '香槟',
  };
  return map[spirit] || spirit;
}

export function getRandomRecommendation(): Recommendation[] {
  const cocktails = cocktailsData as Cocktail[];
  const shuffled = [...cocktails].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 5).map((c, i) => ({
    name: c.name,
    nameEn: c.nameEn,
    reason: [
      '缘分让你们相遇，试试这款吧',
      '随机到的就是命运的安排，来一杯？',
      '今天就喝它了，说不定会有惊喜',
      '让运气帮你选一杯，相信直觉',
      '人生就是要多尝试，这款值得一看',
    ][i],
    confidence: 0.68 + Math.random() * 0.1,
  }));
}
