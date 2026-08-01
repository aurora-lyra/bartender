import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Calendar, TrendingUp, Award, BarChart2, Droplet, BookOpen } from 'react-feather';
import PageHeader from '../components/UI/PageHeader';
import GlassCard from '../components/UI/GlassCard';
import { useArchive } from '../context/ArchiveContext';
import cocktailsData from '../data/cocktails.json';
import { translateTaste, tasteColorMap } from '../utils/translations';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] } },
};

const SectionTitle: React.FC<{ icon: React.ReactNode; children: React.ReactNode }> = ({ icon, children }) => (
  <h2 className="text-lg md:text-xl font-serif text-white/90 flex items-center gap-2 mb-4">
    <span className="text-gold-400">{icon}</span>
    {children}
  </h2>
);

const StatCard: React.FC<{ icon: React.ReactNode; label: string; value: string | number }> = ({
  icon, label, value,
}) => (
  <motion.div variants={itemVariants}>
    <div className="glass-card rounded-2xl p-4 md:p-5 text-center">
      <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-gold-500/15 flex items-center justify-center text-gold-400">
        {icon}
      </div>
      <p className="text-xl md:text-2xl font-bold text-white tabular-nums">{value}</p>
      <p className="text-xs text-gray-400 mt-0.5">{label}</p>
    </div>
  </motion.div>
);

const Yearbook: React.FC = () => {
  const { records } = useArchive();

  const currentYear = new Date().getFullYear();
  const yearRecords = records.filter((r) => new Date(r.date).getFullYear() === currentYear);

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
    const favoriteCocktail = cocktailsData.find((c) => c.id === favoriteCocktailId) || null;

    const averageRating = yearRecords.reduce((sum, r) => sum + r.rating, 0) / yearRecords.length;

    const monthlyData: { month: string; count: number }[] = [];
    for (let i = 0; i < 12; i++) {
      const month = new Date(currentYear, i).toLocaleString('default', { month: 'short' });
      const count = yearRecords.filter((r) => new Date(r.date).getMonth() === i).length;
      monthlyData.push({ month, count });
    }

    const topCocktails = Object.entries(cocktailCounts)
      .sort(([, a], [, b]) => b - a).slice(0, 5)
      .map(([id, count]) => ({
        name: cocktailsData.find((c) => c.id === id)?.name || 'Unknown',
        count,
      }));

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

  const maxMonthCount = Math.max(...stats.monthlyData.map((d) => d.count), 1);

  return (
    <motion.div
      className="min-h-screen px-4 md:px-6 py-6 max-w-4xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={itemVariants}>
        <PageHeader
          title={`${currentYear} 调酒年鉴`}
          titleEn="Yearbook"
          subtitle="你的年度调酒记录"
          icon={<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>}
        />
      </motion.div>

      {/* 空状态 */}
      {yearRecords.length === 0 && (
        <motion.div variants={itemVariants}>
          <GlassCard className="text-center py-16">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold-500/10 flex items-center justify-center text-gold-400/70">
              <Calendar size={28} strokeWidth={1.2} />
            </div>
            <p className="text-gray-300 text-lg font-serif italic mb-2">今年还没有调酒记录</p>
            <p className="text-gray-500 text-sm">去「调酒档案」记录你的第一杯，见证今年的微醺成长</p>
          </GlassCard>
        </motion.div>
      )}

      {/* 统计概览 */}
      <motion.div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <StatCard icon={<BarChart2 size={18} />} label="调酒总数" value={stats.totalCocktails} />
        <StatCard icon={<TrendingUp size={18} />} label="独特配方" value={stats.uniqueCocktails} />
        <StatCard icon={<Award size={18} />} label="平均评分" value={stats.averageRating.toFixed(1)} />
        <StatCard icon={<Droplet size={18} />} label="最爱" value={stats.favoriteCocktail?.name || '—'} />
      </motion.div>

      {/* 月度活动 */}
      <motion.div variants={itemVariants}>
        <GlassCard className="mb-6">
          <SectionTitle icon={<Calendar size={18} />}>月度活动</SectionTitle>
          <div className="flex items-end gap-2 h-40">
            {stats.monthlyData.map((data) => (
              <div key={data.month} className="flex-1 flex flex-col items-center justify-end h-full gap-1.5">
                {data.count > 0 && (
                  <span className="text-[10px] text-gold-400 tabular-nums">{data.count}</span>
                )}
                <motion.div
                  className="w-full max-w-[28px] bg-gradient-to-t from-gold-600/60 to-gold-400/80 rounded-t-md"
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                  style={{
                    height: `${(data.count / maxMonthCount) * 100}%`,
                    transformOrigin: 'bottom',
                    minHeight: data.count > 0 ? 6 : 0,
                  }}
                />
                <p className="text-[10px] text-gray-500">{data.month}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      </motion.div>

      {/* 最受欢迎 */}
      {stats.topCocktails.length > 0 && (
        <motion.div variants={itemVariants}>
          <GlassCard className="mb-6">
            <SectionTitle icon={<TrendingUp size={18} />}>最受欢迎</SectionTitle>
            <div className="space-y-1">
              {stats.topCocktails.map((cocktail, index) => (
                <div key={cocktail.name} className="flex items-center justify-between py-2.5 border-b border-white/5 last:border-0">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className={`w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                      index === 0 ? 'bg-gold-500/25 text-gold-300' : 'bg-white/5 text-gray-400'
                    }`}>
                      {index + 1}
                    </span>
                    <span className="text-white text-sm truncate">{cocktail.name}</span>
                  </div>
                  <span className="text-gray-400 text-sm flex-shrink-0">{cocktail.count} 次</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      )}

      {/* 口味偏好 */}
      {Object.keys(stats.tastePreferences).length > 0 && (
        <motion.div variants={itemVariants}>
          <GlassCard className="mb-6">
            <SectionTitle icon={<BookOpen size={18} />}>口味偏好</SectionTitle>
            <div className="flex flex-wrap gap-2">
              {Object.entries(stats.tastePreferences)
                .sort(([, a], [, b]) => b - a)
                .map(([taste, count]) => (
                  <span key={taste} className={`taste-tag ${tasteColorMap[taste] || 'default'}`}>
                    {translateTaste(taste)}
                    <span className="ml-1.5 text-gold-400 tabular-nums">{count}</span>
                  </span>
                ))}
            </div>
          </GlassCard>
        </motion.div>
      )}

      {/* 成就徽章 */}
      <motion.div variants={itemVariants}>
        <GlassCard>
          <SectionTitle icon={<Award size={18} />}>成就徽章</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {achievements.map((a) => (
              <div
                key={a.id}
                className={`p-4 rounded-xl border flex items-center gap-3 transition-colors ${
                  a.unlocked
                    ? 'border-gold-500/40 bg-gold-500/10'
                    : 'border-white/5 bg-white/[0.02] opacity-50'
                }`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                  a.unlocked ? 'bg-gold-500 text-dark-950' : 'bg-dark-600 text-gray-400'
                }`}>
                  <Award size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text-white font-medium text-sm">{a.name}</p>
                  <p className="text-xs text-gray-400 truncate">{a.description}</p>
                </div>
                {a.unlocked && (
                  <span className="ml-auto text-[10px] text-gold-400 flex-shrink-0">已解锁</span>
                )}
              </div>
            ))}
          </div>
        </GlassCard>
      </motion.div>

      {/* 底部标语 */}
      <motion.div variants={itemVariants} className="pt-10">
        <div className="slogan-divider" />
        <div className="flex items-center justify-center py-6">
          <span className="font-serif italic tracking-widest text-sm text-gray-400">
            记录每一刻微醺时光
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Yearbook;
