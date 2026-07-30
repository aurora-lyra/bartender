import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Calendar } from 'react-feather';
import PageHeader from '../components/UI/PageHeader';
import SafeImage from '../components/UI/SafeImage';
import GlassCard from '../components/UI/GlassCard';
import GradientButton from '../components/UI/GradientButton';
import RatingStars from '../components/UI/RatingStars';
import { useArchive } from '../context/ArchiveContext';
import { Cocktail } from '../types/cocktail';
import cocktailsData from '../data/cocktails.json';

const AnimatePresenceWrapper = AnimatePresence as React.FC<{ children: React.ReactNode }>;

const Archives: React.FC = () => {
  const { records, addRecord, removeRecord } = useArchive();
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedCocktail, setSelectedCocktail] = useState<Cocktail | null>(null);
  const [rating, setRating] = useState(0);
  const [notes, setNotes] = useState('');

  const handleAddRecord = () => {
    if (!selectedCocktail) return;
    addRecord({
      cocktailId: selectedCocktail.id,
      rating,
      notes,
      date: new Date().toISOString(),
      ingredients: selectedCocktail.ingredients.map((i) => ({ id: i.id, amount: i.amount, unit: i.unit })),
    });
    setShowAddForm(false);
    setSelectedCocktail(null);
    setRating(0);
    setNotes('');
  };

  const sortedRecords = [...records].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="min-h-screen px-4 md:px-6 py-6 max-w-4xl mx-auto">
      <PageHeader
        title="调酒档案"
        titleEn="Archive"
        subtitle={records.length > 0 ? `已记录 ${records.length} 条调酒记录` : '记录你的调酒历程'}
        icon={<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>}
      >
        <motion.button className="btn-dark mt-3" onClick={() => setShowAddForm(true)} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Plus size={16} /> 添加记录
        </motion.button>
      </PageHeader>

      {/* Add Form */}
      <AnimatePresenceWrapper>
        {showAddForm && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mb-8">
            <GlassCard>
              <h2 className="text-xl font-serif text-white mb-4">记录调酒</h2>
              <div className="mb-4">
                <label className="block text-gray-400 mb-2 text-sm">选择鸡尾酒</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-h-48 overflow-y-auto">
                  {(cocktailsData as Cocktail[]).map((cocktail) => (
                    <button
                      key={cocktail.id}
                      onClick={() => setSelectedCocktail(cocktail)}
                      className={`p-2 rounded-lg text-left text-sm transition-colors ${
                        selectedCocktail?.id === cocktail.id ? 'bg-gold-500/20 border border-gold-500 text-white' : 'bg-dark-700 text-gray-300 hover:bg-dark-600 border border-transparent'
                      }`}
                    >
                      {cocktail.name}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-gray-400 mb-2 text-sm">评分</label>
                <RatingStars rating={rating} onRatingChange={setRating} size={28} />
              </div>
              <div className="mb-4">
                <label className="block text-gray-400 mb-2 text-sm">笔记</label>
                <textarea value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full bg-dark-700 border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-gold-500 h-24 resize-none text-sm" placeholder="口感如何？有什么调整建议？" />
              </div>
              <div className="flex gap-3">
                <GradientButton onClick={handleAddRecord}>保存记录</GradientButton>
                <button onClick={() => setShowAddForm(false)} className="px-6 py-2 text-gray-400 hover:text-white transition-colors">取消</button>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresenceWrapper>

      {/* Records List */}
      <div className="space-y-3">
        {sortedRecords.length === 0 ? (
          <GlassCard className="text-center py-16">
            <p className="text-gray-400 text-lg">还没有记录，快去调一杯鸡尾酒吧！</p>
          </GlassCard>
        ) : (
          sortedRecords.map((record, index) => {
            const cocktail = (cocktailsData as Cocktail[]).find((c) => c.id === record.cocktailId);
            return (
              <motion.div key={record.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.04 }}>
                <div className="list-item-card">
                  <div className="flex items-center gap-4">
                    <div className="card-image" style={{ width: '64px', height: '64px', borderRadius: '12px' }}>
                      <SafeImage src={cocktail?.image || ''} alt={cocktail?.name || ''} className="w-full h-full object-cover" fallback="🍸" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base font-medium text-white truncate">{cocktail?.name || '未知鸡尾酒'}</h3>
                      <p className="text-sm text-gold-400 italic font-serif truncate">{cocktail?.nameEn}</p>
                      <RatingStars rating={record.rating} readonly size={14} />
                      {record.notes && <p className="text-gray-400 text-sm mt-1 truncate">{record.notes}</p>}
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="flex items-center gap-1 text-gray-400 text-xs">
                        <Calendar size={12} />
                        <span>{new Date(record.date).toLocaleDateString('zh-CN')}</span>
                      </div>
                    </div>
                    <button onClick={() => removeRecord(record.id)} className="p-2 text-gray-500 hover:text-red-500 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </div>

      <div className="page-slogan">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 22h8M12 11v11M12 11c-3 0-4-3-4-6s2-4 4-4 4 1 4 4-1 6-4 6z" />
        </svg>
        <span>每一杯都值得被记住</span>
      </div>
    </div>
  );
};

export default Archives;
