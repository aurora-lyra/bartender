import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Plus, Trash2, Calendar, BookOpen, Droplet, Award, Clock, Edit3, BarChart2, ChevronDown, ChevronUp
} from 'react-feather';
import SafeImage from '../components/UI/SafeImage';
import GlassCard from '../components/UI/GlassCard';
import GradientButton from '../components/UI/GradientButton';
import RatingStars from '../components/UI/RatingStars';
import AnimatePresenceWrapper from '../components/UI/AnimatePresenceWrapper';
import { useArchive } from '../context/ArchiveContext';
import { Cocktail } from '../types/cocktail';
import cocktailsData from '../data/cocktails.json';
import { tasteColorMap, translateTaste } from '../utils/translations';

/* ── 统一的入场动画 ── */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] } },
};

/* ── 统计卡片（与应用金色风格统一） ── */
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

/* ── 章节标题 ── */
const SectionTitle: React.FC<{ icon: React.ReactNode; children: React.ReactNode }> = ({ icon, children }) => (
  <h2 className="text-lg md:text-xl font-serif text-white/90 flex items-center gap-2 mb-4">
    <span className="text-gold-400">{icon}</span>
    {children}
  </h2>
);

const Archives: React.FC = () => {
  const { records, addRecord, removeRecord } = useArchive();
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedCocktail, setSelectedCocktail] = useState<Cocktail | null>(null);
  const [rating, setRating] = useState(0);
  const [notes, setNotes] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleAddRecord = () => {
    if (!selectedCocktail) return;
    addRecord({
      cocktailId: selectedCocktail.id,
      rating,
      notes,
      date: new Date().toISOString(),
      ingredients: selectedCocktail.ingredients.map((i) => ({
        id: i.id,
        amount: i.amount,
        unit: i.unit,
      })),
    });
    setShowAddForm(false);
    setSelectedCocktail(null);
    setRating(0);
    setNotes('');
  };

  const handleDelete = (id: string) => {
    if (window.confirm('确定删除这条记录吗？此操作不可撤销。')) {
      removeRecord(id);
    }
  };

  const sortedRecords = useMemo(
    () => [...records].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
    [records]
  );

  const stats = useMemo(() => {
    if (records.length === 0) {
      return { total: 0, avgRating: '0.0', unique: 0, recentDays: 0 };
    }
    const avg = records.reduce((s, r) => s + r.rating, 0) / records.length;
    const dates = records.map((r) => new Date(r.date).getTime());
    const span = Math.max(1, Math.ceil((Math.max(...dates) - Math.min(...dates)) / 86400000));
    return {
      total: records.length,
      avgRating: avg.toFixed(1),
      unique: new Set(records.map((r) => r.cocktailId)).size,
      recentDays: span,
    };
  }, [records]);

  return (
    <motion.div
      className="min-h-screen px-4 md:px-6 py-6 max-w-4xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* ─── 个人档案头 ─── */}
      <motion.div variants={itemVariants} className="mb-8">
        <div className="glass-card rounded-2xl p-5 md:p-6 relative overflow-hidden">
          <div className="absolute -top-16 -right-16 w-48 h-48 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />
          <div className="relative flex items-center gap-4 md:gap-6">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-gold-500/30 to-gold-500/5 border border-gold-500/30 flex items-center justify-center text-gold-400 flex-shrink-0">
              <Droplet size={28} strokeWidth={1.2} />
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="text-xl md:text-2xl font-serif text-white">调酒师</h1>
              <p className="text-xs md:text-sm text-gold-400/80 italic font-serif mb-1">Bartender's Archive</p>
              <p className="text-sm text-gray-400 truncate">
                {records.length > 0
                  ? `已记录 ${records.length} 杯，跨越 ${stats.recentDays} 天的调酒旅程`
                  : '你的调酒旅程，从这里开始'}
              </p>
            </div>
            <GradientButton
              variant="gold"
              onClick={() => setShowAddForm((v) => !v)}
              className="flex-shrink-0"
            >
              <Plus size={16} className="mr-1" />
              {showAddForm ? '收起' : '添加记录'}
            </GradientButton>
          </div>
        </div>
      </motion.div>

      {/* ─── 统计网格 ─── */}
      <motion.div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        <StatCard icon={<BarChart2 size={18} />} label="总记录" value={stats.total} />
        <StatCard icon={<Award size={18} />} label="平均评分" value={stats.avgRating} />
        <StatCard icon={<Droplet size={18} />} label="调制种类" value={stats.unique} />
        <StatCard icon={<Clock size={18} />} label="跨越天数" value={stats.recentDays} />
      </motion.div>

      {/* ─── 添加记录表单 ─── */}
      <AnimatePresenceWrapper>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            className="mb-8"
          >
            <GlassCard className="p-5 md:p-6">
              <div className="flex items-center gap-2 mb-5">
                <Edit3 size={18} className="text-gold-400" />
                <h2 className="text-lg font-serif text-white">记录调酒</h2>
              </div>

              <div className="mb-5">
                <label className="block text-sm text-gray-400 mb-2">选择鸡尾酒</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-h-48 overflow-y-auto pr-1">
                  {(cocktailsData as Cocktail[]).map((cocktail) => (
                    <motion.button
                      key={cocktail.id}
                      onClick={() => setSelectedCocktail(cocktail)}
                      className={`px-3 py-2.5 rounded-lg text-sm border transition-colors min-h-[44px] ${
                        selectedCocktail?.id === cocktail.id
                          ? 'border-gold-500/60 bg-gold-500/15 text-gold-300'
                          : 'border-white/10 bg-white/5 text-gray-300 hover:border-white/25'
                      }`}
                      whileTap={{ scale: 0.97 }}
                    >
                      {cocktail.name}
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="mb-5">
                <label className="block text-sm text-gray-400 mb-2">评分</label>
                <RatingStars rating={rating} onRatingChange={setRating} size={28} />
              </div>

              <div className="mb-5">
                <label className="block text-sm text-gray-400 mb-2">笔记</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-dark-700 border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-gold-500 resize-none h-24 text-sm"
                  placeholder="口感如何？有什么调整建议？"
                />
              </div>

              <div className="flex gap-3">
                <GradientButton variant="gold" onClick={handleAddRecord}>
                  保存记录
                </GradientButton>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="btn-outlined min-h-[48px]"
                >
                  取消
                </button>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresenceWrapper>

      {/* ─── 记录列表 ─── */}
      <motion.div variants={itemVariants} className="flex items-center justify-between mb-4">
        <SectionTitle icon={<BookOpen size={18} />}>调酒记录</SectionTitle>
        {records.length > 0 && (
          <span className="px-2.5 py-1 rounded-full bg-gold-500/15 text-gold-400 text-xs">
            {records.length} 条
          </span>
        )}
      </motion.div>

      <motion.div className="space-y-3">
        {sortedRecords.length === 0 ? (
          <motion.div variants={itemVariants}>
            <GlassCard className="text-center py-16">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold-500/10 flex items-center justify-center text-gold-400/70">
                <Droplet size={28} strokeWidth={1.2} />
              </div>
              <p className="text-gray-300 text-lg font-serif italic mb-2">还没有记录</p>
              <p className="text-gray-500 text-sm mb-6">快去调一杯鸡尾酒吧，记录你的每一杯故事</p>
              <button onClick={() => setShowAddForm(true)} className="btn-dark">
                <Plus size={16} className="mr-1" /> 添加第一杯
              </button>
            </GlassCard>
          </motion.div>
        ) : (
          sortedRecords.map((record) => {
            const cocktail = (cocktailsData as Cocktail[]).find((c) => c.id === record.cocktailId);
            const isExpanded = expandedId === record.id;
            return (
              <motion.div key={record.id} variants={itemVariants}>
                <div className="glass-card rounded-2xl p-4 md:p-5">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 bg-dark-700">
                      <SafeImage
                        src={cocktail?.image || ''}
                        alt={cocktail?.name || '鸡尾酒'}
                        className="w-full h-full object-cover"
                        fallback="🍸"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="text-white font-medium truncate">{cocktail?.name || '未知鸡尾酒'}</h3>
                          {cocktail?.nameEn && (
                            <p className="text-xs text-gold-400/80 italic font-serif truncate">{cocktail.nameEn}</p>
                          )}
                        </div>
                        <span className="flex items-center gap-1 text-xs text-gray-500 flex-shrink-0">
                          <Calendar size={11} />
                          {new Date(record.date).toLocaleDateString('zh-CN')}
                        </span>
                      </div>

                      <div className="mt-1.5">
                        <RatingStars rating={record.rating} readonly size={14} />
                      </div>

                      {record.notes && (
                        <div className="mt-2">
                          <p
                            className={`text-sm text-gray-400 cursor-pointer ${isExpanded ? '' : 'line-clamp-2'}`}
                            onClick={() => setExpandedId(isExpanded ? null : record.id)}
                            title={isExpanded ? '收起' : '展开'}
                          >
                            {record.notes}
                          </p>
                        </div>
                      )}

                      {cocktail?.taste && cocktail.taste.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {cocktail.taste.slice(0, 3).map((t) => (
                            <span key={t} className={`taste-tag ${tasteColorMap[t] || 'default'}`}>
                              {translateTaste(t)}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                      <motion.button
                        onClick={() => handleDelete(record.id)}
                        className="w-10 h-10 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-500/10 flex items-center justify-center transition-colors"
                        whileTap={{ scale: 0.9 }}
                        aria-label="删除记录"
                      >
                        <Trash2 size={15} />
                      </motion.button>
                      {record.notes && record.notes.length > 40 && (
                        <button
                          onClick={() => setExpandedId(isExpanded ? null : record.id)}
                          className="w-10 h-10 rounded-lg text-gray-500 hover:text-gold-400 flex items-center justify-center transition-colors"
                          aria-label={isExpanded ? '收起笔记' : '展开笔记'}
                        >
                          {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </motion.div>

      {/* ─── 底部标语 ─── */}
      <motion.div variants={itemVariants} className="pt-10">
        <div className="slogan-divider" />
        <div className="flex items-center justify-center gap-3 py-6">
          <span className="font-serif italic tracking-widest text-sm text-gray-400">
            每一杯都值得被记住
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Archives;
