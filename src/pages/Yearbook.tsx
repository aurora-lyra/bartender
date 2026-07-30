import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Calendar, TrendingUp, Award, BarChart2 } from 'react-feather';
import PageHeader from '../components/UI/PageHeader';
import GlassCard from '../components/UI/GlassCard';
import { useArchive } from '../context/ArchiveContext';
import cocktailsData from '../data/cocktails.json';
import { translateTaste } from '../utils/translations';

const Yearbook: React.FC = () => {
  const { records } = useArchive();

  const currentYear = new Date().getFullYear();
  const yearRecords = records.filter(
    (r) => new Date(r.date).getFullYear() === currentYear
  );

  const stats = useMemo(() => {
    if (yearRecords.length === 0) {
      return {
        totalCocktails: 0, uniqueCocktails: 0, favoriteCocktail: null,
        averageRating: 0, monthlyData: [], topCocktails: [], tastePreferences: {},
      };
    }

    const totalCocktails = yearRecords.length;
    const uniqueCocktails = new Set(yearRecords.map((r) => r.cocktailId)).size;

    const cocktailCounts: Record<string, number> = {};
    yearRecords.forEach((r) => { cocktailCounts[r.cocktailId] = (cocktailCounts[r.cocktailId] || 0) + 1; });
    const favoriteCocktailId = Object.entries(cocktailCounts).sort(([, a], [, b]) => b - a)[0]?.[0];
    const favoriteCocktail = cocktailsData.find((c) => c.id === favoriteCocktailId);

    const averageRating = yearRecords.reduce((sum, r) => sum + r.rating, 0) / yearRecords.length;

    const monthlyData: { month: string; count: number }[] = [];
    for (let i = 0; i < 12; i++) {
      const month = new Date(currentYear, i).toLocaleString('default', { month: 'short' });
      const count = yearRecords.filter((r) => new Date(r.date).getMonth() === i).length;
      monthlyData.push({ month, count });
    }

    const topCocktails = Object.entries(cocktailCounts)
      .sort(([, a], [, b]) => b - a).slice(0, 5)
      .map(([id, count]) => ({ name: cocktailsData.find((c) => c.id === id)?.name || 'Unknown', count }));

    const tasteCounts: Record<string, number> = {};
    yearRecords.forEach((r) => {
      cocktailsData.find((c) => c.id === r.cocktailId)?.taste?.forEach((t) => {
        tasteCounts[t] = (tasteCounts[t] || 0) + 1;
      });
    });

    return { totalCocktails, uniqueCocktails, favoriteCocktail, averageRating, monthlyData, topCocktails, tastePreferences: tasteCounts };
  }, [yearRecords, currentYear]);

  const achievements = [
    { id: 'first', name: '初尝滋味', description: '调制第一杯鸡尾酒', unlocked: stats.totalCocktails >= 1 },
    { id: 'ten', name: '小试牛刀', description: '调制10杯鸡尾酒', unlocked: stats.totalCocktails >= 10 },
    { id: 'fifty', name: '调酒大师', description: '调制50杯鸡尾酒', unlocked: stats.totalCocktails >= 50 },
    { id: 'variety', name: '探索者', description: '尝试10种不同的鸡尾酒', unlocked: stats.uniqueCocktails >= 10 },
    { id: 'rated', name: '品鉴师', description: '为20杯鸡尾酒评分', unlocked: yearRecords.filter((r) => r.rating > 0).length >= 20 },
  ];

  return (
    <motion.div
      className="min-h-screen px-4 md:px-6 py-6 max-w-4xl mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
    >
      <PageHeader
        title={`${currentYear} 调酒年鉴`}
        titleEn="Yearbook"
        subtitle="你的年度调酒记录"
        icon={<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>}
      />

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <GlassCard className="text-center p-3 md:p-5">
          <BarChart2 className="mx-auto mb-1.5 md:mb-2 text-gold-500" size={20} />
          <p className="text-xl md:text-2xl font-bold text-white">{stats.totalCocktails}</p>
          <p className="text-xs text-gray-400">调酒总数</p>
        </GlassCard>
        <GlassCard className="text-center p-3 md:p-5">
          <TrendingUp className="mx-auto mb-1.5 md:mb-2 text-gold-500" size={20} />
          <p className="text-xl md:text-2xl font-bold text-white">{stats.uniqueCocktails}</p>
          <p className="text-xs text-gray-400">独特配方</p>
        </GlassCard>
        <GlassCard className="text-center p-3 md:p-5">
          <Award className="mx-auto mb-1.5 md:mb-2 text-gold-500" size={20} />
          <p className="text-xl md:text-2xl font-bold text-white">{stats.averageRating.toFixed(1)}</p>
          <p className="text-xs text-gray-400">平均评分</p>
        </GlassCard>
        <GlassCard className="text-center p-3 md:p-5">
          <Calendar className="mx-auto mb-1.5 md:mb-2 text-gold-500" size={20} />
          <p className="text-sm md:text-base font-bold text-white truncate">{stats.favoriteCocktail?.name || '-'}</p>
          <p className="text-xs text-gray-400">最爱</p>
        </GlassCard>
      </div>

      {/* Monthly Timeline */}
      <GlassCard className="mb-6">
        <h2 className="text-lg font-serif text-white mb-4">月度活动</h2>
        <div className="h-40 flex items-end justify-between gap-2">
          {stats.monthlyData.map((data) => (
            <div key={data.month} className="flex-1 flex flex-col items-center">
              <div
                className="w-full bg-gold-500/80 rounded-t-lg transition-all duration-500"
                style={{ height: `${Math.max((data.count / Math.max(...stats.monthlyData.map((d) => d.count), 1)) * 100, 4)}%` }}
              />
              <p className="text-[10px] text-gray-500 mt-2">{data.month}</p>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Top Cocktails */}
      {stats.topCocktails.length > 0 && (
        <GlassCard className="mb-6">
          <h2 className="text-lg font-serif text-white mb-4">最受欢迎</h2>
          <div className="space-y-2">
            {stats.topCocktails.map((cocktail, index) => (
              <div key={cocktail.name} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                <div className="flex items-center gap-3">
                  <span className="text-gold-500 font-bold text-sm w-6">{index + 1}</span>
                  <span className="text-white text-sm">{cocktail.name}</span>
                </div>
                <span className="text-gray-400 text-sm">{cocktail.count} 次</span>
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      {/* Taste Preferences */}
      {Object.keys(stats.tastePreferences).length > 0 && (
        <GlassCard className="mb-6">
          <h2 className="text-lg font-serif text-white mb-4">口味偏好</h2>
          <div className="flex flex-wrap gap-2">
            {Object.entries(stats.tastePreferences)
              .sort(([, a], [, b]) => b - a)
              .map(([taste, count]) => (
                <div key={taste} className="filter-pill">
                  {translateTaste(taste)} <span className="text-gold-500 ml-1">{count}</span>
                </div>
              ))}
          </div>
        </GlassCard>
      )}

      {/* Achievements */}
      <GlassCard>
        <h2 className="text-lg font-serif text-white mb-4">成就徽章</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {achievements.map((a) => (
            <div key={a.id} className={`p-4 rounded-xl border ${a.unlocked ? 'border-gold-500/40 bg-gold-500/10' : 'border-white/5 bg-dark-700/30 opacity-50'}`}>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${a.unlocked ? 'bg-gold-500' : 'bg-dark-600'}`}>
                  <Award size={18} className="text-white" />
                </div>
                <div>
                  <p className="text-white font-medium text-sm">{a.name}</p>
                  <p className="text-xs text-gray-400">{a.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      <div className="page-slogan">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 22h8M12 11v11M12 11c-3 0-4-3-4-6s2-4 4-4 4 1 4 4-1 6-4 6z" />
        </svg>
        <span>记录每一刻微醺时光</span>
      </div>
    </motion.div>
  );
};

export default Yearbook;
