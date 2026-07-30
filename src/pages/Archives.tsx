import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus, Trash2, Calendar, Award, BookOpen, Clock, TrendingUp,
  Droplet, Edit3, ChevronDown, ChevronUp, BarChart2
} from 'react-feather';
import SafeImage from '../components/UI/SafeImage';
import GlassCard from '../components/UI/GlassCard';
import GradientButton from '../components/UI/GradientButton';
import RatingStars from '../components/UI/RatingStars';
import { useArchive } from '../context/ArchiveContext';
import { Cocktail } from '../types/cocktail';
import cocktailsData from '../data/cocktails.json';

const AnimatePresenceWrapper = AnimatePresence as React.FC<{ children: React.ReactNode }>;

/* ── Page entrance stagger ── */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const cardHover = {
  rest: { scale: 1, y: 0 },
  hover: {
    scale: 1.015,
    y: -4,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
};

/* ── Stat card small component ── */
const StatCard: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: string | number;
  accent?: boolean;
}> = ({ icon, label, value, accent }) => (
  <motion.div
    className="archives-stat-card"
    variants={itemVariants}
    initial="rest"
    whileHover="hover"
    animate="rest"
  >
    <motion.div className="archives-stat-inner" variants={cardHover}>
      <div className={`archives-stat-icon ${accent ? 'accent' : ''}`}>{icon}</div>
      <div className="archives-stat-value">{value}</div>
      <div className="archives-stat-label">{label}</div>
    </motion.div>
  </motion.div>
);

/* ── Decorative divider ── */
const GoldDivider = () => (
  <div className="archives-divider">
    <span className="archives-divider-ornament">&#9830;</span>
  </div>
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

  const sortedRecords = [...records].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  /* ── Derived stats ── */
  const stats = useMemo(() => {
    if (records.length === 0) {
      return { total: 0, avgRating: 0, topCocktail: '—', recentDays: 0 };
    }
    const avg = records.reduce((s, r) => s + r.rating, 0) / records.length;
    const freq: Record<string, number> = {};
    records.forEach((r) => {
      freq[r.cocktailId] = (freq[r.cocktailId] || 0) + 1;
    });
    const topId = Object.entries(freq).sort((a, b) => b[1] - a[1])[0]?.[0];
    const topCocktail =
      (cocktailsData as Cocktail[]).find((c) => c.id === topId)?.name || '—';
    const dates = records.map((r) => new Date(r.date).getTime());
    const span = Math.max(1, Math.ceil((Math.max(...dates) - Math.min(...dates)) / 86400000));
    return { total: records.length, avgRating: avg.toFixed(1), topCocktail, recentDays: span };
  }, [records]);

  /* ── Unique cocktails brewed count ── */
  const uniqueCocktails = useMemo(() => {
    return new Set(records.map((r) => r.cocktailId)).size;
  }, [records]);

  return (
    <motion.div
      className="min-h-screen px-4 md:px-6 py-6 max-w-4xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* ─────────── Profile Hero ─────────── */}
      <motion.div variants={itemVariants} className="mb-8">
        <div className="archives-profile-card">
          {/* Ambient glow */}
          <div className="archives-profile-glow" />

          <div className="relative z-10 flex flex-col sm:flex-row items-center gap-6">
            {/* Avatar */}
            <motion.div
              className="archives-avatar"
              whileHover={{ scale: 1.06, rotate: 2 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            >
              <div className="archives-avatar-ring" />
              <div className="archives-avatar-inner">
                <Droplet size={36} strokeWidth={1.2} />
              </div>
            </motion.div>

            {/* Info */}
            <div className="text-center sm:text-left flex-1">
              <h1 className="archives-username">调酒师</h1>
              <p className="archives-user-title">Bartender's Archive</p>
              <p className="archives-user-bio">
                {records.length > 0
                  ? `已记录 ${records.length} 杯调酒旅程`
                  : '你的调酒旅程，从这里开始'}
              </p>
            </div>

            {/* Quick action */}
            <motion.button
              className="archives-add-btn"
              onClick={() => setShowAddForm(true)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              <Plus size={16} />
              <span>添加记录</span>
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* ─────────── Stats Grid ─────────── */}
      <motion.div
        className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <StatCard
          icon={<BarChart2 size={20} />}
          label="总记录"
          value={stats.total}
          accent
        />
        <StatCard
          icon={<Award size={20} />}
          label="平均评分"
          value={stats.avgRating}
        />
        <StatCard
          icon={<Droplet size={20} />}
          label="调制种类"
          value={uniqueCocktails}
        />
        <StatCard
          icon={<Clock size={20} />}
          label="跨越天数"
          value={stats.recentDays}
        />
      </motion.div>

      {/* ─────────── Top Cocktail Highlight ─────────── */}
      {records.length > 0 && (
        <motion.div variants={itemVariants} className="mb-8">
          <div className="archives-highlight-card">
            <div className="archives-highlight-icon">
              <TrendingUp size={18} />
            </div>
            <div>
              <span className="archives-highlight-label">最常调制</span>
              <span className="archives-highlight-value">{stats.topCocktail}</span>
            </div>
          </div>
        </motion.div>
      )}

      <GoldDivider />

      {/* ─────────── Add Form ─────────── */}
      <AnimatePresenceWrapper>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -20 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8"
          >
            <GlassCard className="archives-form-card">
              <div className="flex items-center gap-3 mb-5">
                <Edit3 size={18} className="text-gold-400" />
                <h2 className="text-xl font-serif text-white">记录调酒</h2>
              </div>

              <div className="mb-5">
                <label className="archives-form-label">选择鸡尾酒</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-h-48 overflow-y-auto archives-cocktail-grid">
                  {(cocktailsData as Cocktail[]).map((cocktail) => (
                    <motion.button
                      key={cocktail.id}
                      onClick={() => setSelectedCocktail(cocktail)}
                      className={`archives-cocktail-pick ${
                        selectedCocktail?.id === cocktail.id ? 'active' : ''
                      }`}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      {cocktail.name}
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="mb-5">
                <label className="archives-form-label">评分</label>
                <RatingStars rating={rating} onRatingChange={setRating} size={28} />
              </div>

              <div className="mb-5">
                <label className="archives-form-label">笔记</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="archives-textarea"
                  placeholder="口感如何？有什么调整建议？"
                />
              </div>

              <div className="flex gap-3">
                <GradientButton variant="gold" onClick={handleAddRecord}>
                  保存记录
                </GradientButton>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="archives-cancel-btn min-h-[48px]"
                >
                  取消
                </button>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresenceWrapper>

      {/* ─────────── Section Header ─────────── */}
      <motion.div variants={itemVariants} className="flex items-center justify-between mb-4">
        <h2 className="text-lg md:text-xl font-serif text-white/90 flex items-center gap-2">
          <BookOpen size={18} className="text-gold-400" />
          调酒记录
        </h2>
        {records.length > 0 && (
          <span className="archives-count-badge">{records.length} 条</span>
        )}
      </motion.div>

      {/* ─────────── Records List ─────────── */}
      <motion.div className="space-y-3" variants={containerVariants} initial="hidden" animate="visible">
        {sortedRecords.length === 0 ? (
          <motion.div variants={itemVariants}>
            <GlassCard className="text-center py-20">
              <motion.div
                className="text-5xl mb-4"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                🍸
              </motion.div>
              <p className="text-gray-400 text-lg font-serif italic mb-2">
                还没有记录
              </p>
              <p className="text-gray-500 text-sm">
                快去调一杯鸡尾酒吧，记录你的每一杯故事
              </p>
            </GlassCard>
          </motion.div>
        ) : (
          sortedRecords.map((record, index) => {
            const cocktail = (cocktailsData as Cocktail[]).find(
              (c) => c.id === record.cocktailId
            );
            const isExpanded = expandedId === record.id;
            return (
              <motion.div
                key={record.id}
                variants={itemVariants}
                custom={index}
              >
                <motion.div
                  className="archives-record-card"
                  initial="rest"
                  whileHover="hover"
                  animate="rest"
                  variants={cardHover}
                >
                  <div className="flex items-start gap-4">
                    {/* Cocktail image */}
                    <div className="archives-record-image">
                      <SafeImage
                        src={cocktail?.image || ''}
                        alt={cocktail?.name || ''}
                        className="w-full h-full object-cover"
                        fallback="🍸"
                      />
                      <div className="archives-record-image-overlay" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="archives-record-name">
                            {cocktail?.name || '未知鸡尾酒'}
                          </h3>
                          <p className="archives-record-name-en">
                            {cocktail?.nameEn}
                          </p>
                        </div>
                        <div className="archives-record-date">
                          <Calendar size={12} />
                          <span>{new Date(record.date).toLocaleDateString('zh-CN')}</span>
                        </div>
                      </div>

                      <div className="mt-1.5">
                        <RatingStars rating={record.rating} readonly size={14} />
                      </div>

                      {record.notes && (
                        <motion.div
                          className="mt-2"
                          initial={false}
                          animate={{ height: isExpanded ? 'auto' : '2.4em' }}
                          style={{ overflow: 'hidden' }}
                        >
                          <p
                            className="archives-record-notes cursor-pointer"
                            onClick={() =>
                              setExpandedId(isExpanded ? null : record.id)
                            }
                          >
                            {record.notes}
                          </p>
                        </motion.div>
                      )}

                      {/* Tags */}
                      {cocktail?.taste && cocktail.taste.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {cocktail.taste.slice(0, 3).map((t) => (
                            <span key={t} className={`taste-tag ${t}`}>
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col items-end gap-2 flex-shrink-0">
                      <motion.button
                        onClick={() => removeRecord(record.id)}
                        className="archives-delete-btn min-w-[44px] min-h-[44px]"
                        whileHover={{ scale: 1.1, color: '#ef4444' }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Trash2 size={15} />
                      </motion.button>
                      {record.notes && record.notes.length > 40 && (
                        <button
                          onClick={() =>
                            setExpandedId(isExpanded ? null : record.id)
                          }
                          className="archives-expand-btn"
                        >
                          {isExpanded ? (
                            <ChevronUp size={14} />
                          ) : (
                            <ChevronDown size={14} />
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })
        )}
      </motion.div>

      {/* ─────────── Bottom Slogan ─────────── */}
      <motion.div
        className="archives-bottom-slogan"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 1 }}
      >
        <div className="slogan-divider" />
        <div className="flex items-center justify-center gap-3">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M8 22h8M12 11v11M12 11c-3 0-4-3-4-6s2-4 4-4 4 1 4 4-1 6-4 6z" />
          </svg>
          <span className="font-serif italic tracking-widest text-sm">
            每一杯都值得被记住
          </span>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M8 22h8M12 11v11M12 11c-3 0-4-3-4-6s2-4 4-4 4 1 4 4-1 6-4 6z" />
          </svg>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Archives;
