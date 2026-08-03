import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shuffle, Star, Search, MapPin, MessageCircle, ArrowRight, Package } from 'react-feather';
import { Link } from 'react-router-dom';
import PageHeader from '../components/UI/PageHeader';
import PageFrame from '../components/Layout/PageFrame';
import SafeImage from '../components/UI/SafeImage';
import GlassCard from '../components/UI/GlassCard';
import GradientButton from '../components/UI/GradientButton';
import { useBar } from '../context/BarContext';
import {
  getMoodBasedRecommendation,
  getKeywordBasedRecommendation,
  getSceneBasedRecommendation,
  getIngredientBasedRecommendation,
  getRandomRecommendation,
  getFreeRecommendation,
} from '../services/aiService';
import cocktailsData from '../data/cocktails.json';
import { Recommendation as RecommendationItem } from '../types/recommendation';

const Recommendation: React.FC = () => {
  const { inventory } = useBar();
  const [mood, setMood] = useState('');
  const [selectedKeywords, setSelectedKeywords] = useState<string[]>([]);
  const [scene, setScene] = useState('');
  const [freeText, setFreeText] = useState('');
  const [recommendations, setRecommendations] = useState<RecommendationItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'free' | 'mood' | 'keyword' | 'random' | 'ingredient' | 'scene'>('free');

  // 组件卸载后不再更新状态，避免内存泄漏警告
  const mountedRef = useRef(true);
  useEffect(() => {
    mountedRef.current = true;
    return () => { mountedRef.current = false; };
  }, []);

  const safeSetRecommendations = (recs: RecommendationItem[]) => {
    if (mountedRef.current) setRecommendations(recs);
  };
  const safeSetLoading = (value: boolean) => {
    if (mountedRef.current) setLoading(value);
  };

  const keywords = [
    { value: 'refreshing', label: '清爽' }, { value: 'strong', label: '烈性' },
    { value: 'sweet', label: '甜味' }, { value: 'sour', label: '酸味' },
    { value: 'bitter', label: '苦味' }, { value: 'fruity', label: '果味' },
    { value: 'creamy', label: '奶香' }, { value: 'spicy', label: '辛辣' },
    { value: 'herbal', label: '草本' }, { value: 'smoky', label: '烟熏' },
    { value: 'floral', label: '花香' }, { value: 'tropical', label: '热带' },
    { value: 'coffee', label: '咖啡' }, { value: 'mint', label: '薄荷' },
  ];

  const moods = [
    { value: '放松', label: '放松' }, { value: '活力', label: '活力' },
    { value: '浪漫', label: '浪漫' }, { value: '忧郁', label: '忧郁' },
    { value: '开心', label: '开心' }, { value: '疲惫', label: '疲惫' },
    { value: '兴奋', label: '兴奋' }, { value: '平静', label: '平静' },
    { value: '清爽', label: '清爽' }, { value: '温暖', label: '温暖' },
    { value: '庆祝', label: '庆祝' }, { value: '约会', label: '约会' },
  ];

  const scenes = [
    { value: '约会之夜', label: '约会之夜' }, { value: '家庭派对', label: '家庭派对' },
    { value: '休闲小酌', label: '休闲小酌' }, { value: '庆祝活动', label: '庆祝活动' },
    { value: '放松时刻', label: '放松时刻' }, { value: '夏日午后', label: '夏日午后' },
    { value: '冬日夜晚', label: '冬日夜晚' }, { value: '早午餐', label: '早午餐' },
    { value: '海滩派对', label: '海滩派对' }, { value: '正式晚宴', label: '正式晚宴' },
    { value: '生日', label: '生日' }, { value: '毕业', label: '毕业' },
  ];

  const tabs = [
    { id: 'free', label: '智能对话', icon: MessageCircle },
    { id: 'mood', label: '心情', icon: Star },
    { id: 'keyword', label: '口味', icon: Search },
    { id: 'scene', label: '场景', icon: MapPin },
    { id: 'random', label: '随机', icon: Shuffle },
    { id: 'ingredient', label: '酒柜', icon: Package },
  ] as const;

  const handleFreeRecommendation = async () => {
    if (!freeText.trim()) return;
    safeSetLoading(true);
    try {
      const response = await getFreeRecommendation(freeText);
      const parsed: { recommendations?: RecommendationItem[] } = JSON.parse(response);
      safeSetRecommendations(parsed.recommendations || []);
    } catch (e) {
      console.error('免费推荐失败:', e);
      safeSetRecommendations(getRandomRecommendation());
    } finally {
      safeSetLoading(false);
    }
  };

  const handleMoodRecommendation = async () => {
    if (!mood) return;
    safeSetLoading(true);
    try {
      const response = await getMoodBasedRecommendation(mood);
      const parsed: { recommendations?: RecommendationItem[] } = JSON.parse(response);
      safeSetRecommendations(parsed.recommendations || []);
    } catch (e) {
      console.error('心情推荐失败:', e);
      safeSetRecommendations(getRandomRecommendation());
    } finally {
      safeSetLoading(false);
    }
  };

  const handleKeywordRecommendation = async () => {
    if (selectedKeywords.length === 0) return;
    safeSetLoading(true);
    try {
      const response = await getKeywordBasedRecommendation(selectedKeywords);
      const parsed: { recommendations?: RecommendationItem[] } = JSON.parse(response);
      safeSetRecommendations(parsed.recommendations || []);
    } catch (e) {
      console.error('口味推荐失败:', e);
      safeSetRecommendations(getRandomRecommendation());
    } finally {
      safeSetLoading(false);
    }
  };

  const handleSceneRecommendation = async () => {
    if (!scene) return;
    safeSetLoading(true);
    try {
      const response = await getSceneBasedRecommendation(scene);
      const parsed: { recommendations?: RecommendationItem[] } = JSON.parse(response);
      safeSetRecommendations(parsed.recommendations || []);
    } catch (e) {
      console.error('场景推荐失败:', e);
      safeSetRecommendations(getRandomRecommendation());
    } finally {
      safeSetLoading(false);
    }
  };

  const handleRandomRecommendation = () => setRecommendations(getRandomRecommendation());

  const handleIngredientRecommendation = () => {
    const inventoryIngredients = inventory.map((item) => item.ingredientId);
    setRecommendations(getIngredientBasedRecommendation(inventoryIngredients));
  };

  const toggleKeyword = (keyword: string) => {
    setSelectedKeywords((prev) => prev.includes(keyword) ? prev.filter((k) => k !== keyword) : [...prev, keyword]);
  };

  return (
    <PageFrame>
      <PageHeader
        title="今日推荐"
        titleEn="Recommendation"
        subtitle="告诉我你想要什么，AI为你智能推荐"
        icon={<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/></svg>}
      />

      {/* Tabs */}
      <motion.div className="flex flex-nowrap gap-2 mb-6 overflow-x-auto pb-1 scrollbar-hide" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`filter-pill flex-shrink-0 ${activeTab === tab.id ? 'active' : ''}`}
            >
              <Icon size={14} /> {tab.label}
            </button>
          );
        })}
      </motion.div>

      {/* Content */}
      <GlassCard className="mb-6">
        {activeTab === 'free' && (
          <div>
            <h2 className="text-lg font-serif text-white mb-3">告诉我你想要什么</h2>
            <p className="text-gray-400 text-sm mb-4">随便说，比如："我今天心情不好，想喝点甜的"、"适合约会的酒"</p>
            <textarea
              value={freeText}
              onChange={(e) => setFreeText(e.target.value)}
              className="w-full bg-dark-700 border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-gold-500 mb-4 resize-none h-24 text-sm"
              placeholder="随便说说你的想法..."
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleFreeRecommendation(); } }}
            />
            <GradientButton onClick={handleFreeRecommendation} disabled={!freeText.trim() || loading}>
              {loading ? 'AI思考中...' : '智能推荐'}
            </GradientButton>
          </div>
        )}

        {activeTab === 'mood' && (
          <div>
            <h2 className="text-lg font-serif text-white mb-3">今天心情如何？</h2>
            <div className="flex flex-nowrap gap-2 mb-6 overflow-x-auto pb-1 scrollbar-hide">
              {moods.map((m) => (
                <button key={m.value} onClick={() => setMood(m.value)} className={`filter-pill flex-shrink-0 ${mood === m.value ? 'active' : ''}`}>
                  {m.label}
                </button>
              ))}
            </div>
            <GradientButton onClick={handleMoodRecommendation} disabled={!mood || loading}>
              {loading ? 'AI思考中...' : '获取推荐'}
            </GradientButton>
          </div>
        )}

        {activeTab === 'keyword' && (
          <div>
            <h2 className="text-lg font-serif text-white mb-3">选择口味偏好</h2>
            <p className="text-gray-400 text-sm mb-4">可以选多个，AI会综合考虑</p>
            <div className="flex flex-nowrap gap-2 mb-6 overflow-x-auto pb-1 scrollbar-hide">
              {keywords.map((kw) => (
                <button key={kw.value} onClick={() => toggleKeyword(kw.value)} className={`filter-pill flex-shrink-0 ${selectedKeywords.includes(kw.value) ? 'active' : ''}`}>
                  {kw.label}
                </button>
              ))}
            </div>
            <GradientButton onClick={handleKeywordRecommendation} disabled={selectedKeywords.length === 0 || loading}>
              {loading ? 'AI思考中...' : `获取推荐（已选${selectedKeywords.length}个口味）`}
            </GradientButton>
          </div>
        )}

        {activeTab === 'random' && (
          <div className="text-center py-4">
            <h2 className="text-lg font-serif text-white mb-3">试试手气？</h2>
            <p className="text-gray-400 text-sm mb-6">让命运为你选择一杯鸡尾酒</p>
            <GradientButton onClick={handleRandomRecommendation}>
              <Shuffle size={16} className="mr-2" /> 随机推荐
            </GradientButton>
          </div>
        )}

        {activeTab === 'ingredient' && (
          <div>
            <h2 className="text-lg font-serif text-white mb-3">根据酒柜推荐</h2>
            <p className="text-gray-400 text-sm mb-6">
              {inventory.length === 0 ? '酒柜空空如也，快添加一些材料吧！' : `酒柜中有 ${inventory.length} 种材料`}
            </p>
            <GradientButton onClick={handleIngredientRecommendation} disabled={inventory.length === 0}>
              查找可调制的鸡尾酒
            </GradientButton>
          </div>
        )}

        {activeTab === 'scene' && (
          <div>
            <h2 className="text-lg font-serif text-white mb-3">什么场合？</h2>
            <div className="flex flex-nowrap gap-2 mb-6 overflow-x-auto pb-1 scrollbar-hide">
              {scenes.map((s) => (
                <button key={s.value} onClick={() => setScene(s.value)} className={`filter-pill flex-shrink-0 ${scene === s.value ? 'active' : ''}`}>
                  {s.label}
                </button>
              ))}
            </div>
            <GradientButton onClick={handleSceneRecommendation} disabled={!scene || loading}>
              {loading ? 'AI思考中...' : '获取推荐'}
            </GradientButton>
          </div>
        )}
      </GlassCard>

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
          <h2 className="text-lg font-serif text-white mb-4">推荐结果</h2>
          <div className="space-y-3">
            {[...recommendations].sort((a, b) => b.confidence - a.confidence).map((rec, index) => {
              const cocktail = cocktailsData.find((c) => c.name === rec.name);
              return (
                <motion.div key={`${rec.name}-${index}`} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.08 }}>
                  <div className="list-item-card">
                    <div className="flex items-center gap-4">
                      {cocktail?.image && (
                        <div className="card-image" style={{ width: '56px', height: '56px', borderRadius: '12px' }}>
                          <SafeImage src={cocktail.image} alt={rec.name} className="w-full h-full object-cover" fallback="🍸" />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base font-medium text-white">{rec.name}</h3>
                        {rec.nameEn && <p className="text-sm text-gold-400 italic font-serif">{rec.nameEn}</p>}
                        <p className="text-gray-400 text-sm mt-1">{rec.reason}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-gold-500 font-medium text-sm">{Math.round(rec.confidence * 100)}%</p>
                        <p className="text-xs text-gray-500">匹配度</p>
                      </div>
                      {cocktail && (
                        <Link to={`/recipes/${cocktail.id}`} className="circle-arrow-btn flex-shrink-0">
                          <ArrowRight size={16} />
                        </Link>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      )}

      <div className="page-slogan">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 22h8M12 11v11M12 11c-3 0-4-3-4-6s2-4 4-4 4 1 4 4-1 6-4 6z" />
        </svg>
        <span>让AI为你找到完美的一杯</span>
      </div>
    </PageFrame>
  );
};

export default Recommendation;
