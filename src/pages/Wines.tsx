import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ArrowRight, ChevronLeft, ChevronRight, Search } from 'react-feather';
import PageHeader from '../components/UI/PageHeader';
import SafeImage from '../components/UI/SafeImage';
import winesData from '../data/wines.json';

const AnimatePresenceWrapper = AnimatePresence as any;

interface Wine {
  id: string;
  name: string;
  nameEn: string;
  category: string;
  type: string;
  alcohol: number;
  taste: string[];
  description: string;
  flavor: string;
  scene: string;
  pairing: string;
  temperature: string;
  image: string;
  origin: string;
}

const Wines: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedWine, setSelectedWine] = useState<Wine | null>(null);
  const pageSize = 9;

  const wines = winesData as Wine[];

  const categories = [
    { value: 'all', label: '全部' },
    { value: 'cider', label: '诱惑系列' },
    { value: 'white-wine', label: '白葡萄酒' },
    { value: 'red-wine', label: '红葡萄酒' },
    { value: 'sparkling', label: '起泡酒' },
    { value: 'rose', label: '桃红' },
    { value: 'sweet-wine', label: '甜酒' },
    { value: 'fortified', label: '加强酒' },
  ];

  const tasteColorMap: Record<string, string> = {
    sweet: 'sweet', fruity: 'fruity', refreshing: 'refreshing',
    light: 'refreshing', citrus: 'fruity', floral: 'floral',
    herbal: 'herbal', bitter: 'bitter', bubbly: 'refreshing',
    buttery: 'creamy', tropical: 'fruity', sour: 'sour',
    strong: 'strong', tannic: 'bitter', smooth: 'creamy',
    earthy: 'herbal', elegant: 'floral', nutty: 'creamy',
    dry: 'bitter', complex: 'spiced', spiced: 'spiced',
    rich: 'strong', creamy: 'creamy', plum: 'fruity',
  };

  const tasteTranslation: Record<string, string> = {
    sweet: '甜', fruity: '果味', refreshing: '清爽', light: '轻盈',
    citrus: '柑橘', floral: '花香', herbal: '草本', bitter: '苦',
    bubbly: '气泡', buttery: '奶油', tropical: '热带', sour: '酸',
    strong: '浓郁', tannic: '单宁', smooth: '柔滑', earthy: '泥土',
    elegant: '优雅', nutty: '坚果', dry: '干型', complex: '复杂',
    spiced: '香料', rich: '浓郁', creamy: '奶油', plum: '李子',
  };

  const filteredWines = useMemo(() => {
    let result = wines;
    if (activeCategory !== 'all') {
      result = result.filter(w => w.category === activeCategory);
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(w =>
        w.name.toLowerCase().includes(q) ||
        w.nameEn.toLowerCase().includes(q) ||
        w.type.toLowerCase().includes(q)
      );
    }
    return result;
  }, [wines, activeCategory, searchQuery]);

  const totalPages = Math.ceil(filteredWines.length / pageSize);
  const pagedWines = filteredWines.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] } },
  };

  return (
    <div className="min-h-screen px-4 md:px-6 py-6 max-w-7xl mx-auto">
      {/* Page Header */}
      <PageHeader
        title="酒单"
        titleEn="Wine List"
        subtitle="探索世界各地的佳酿，发现属于你的灵感"
        icon={<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 22h8M12 11v11M12 11c-3 0-4-3-4-6s2-4 4-4 4 1 4 4-1 6-4 6z"/><path d="M12 5c1-2 3-3 4-2"/></svg>}
      />

      {/* Search */}
      <motion.div
        className="mb-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
      >
        <div className="search-pill">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="搜索酒品名称、类型..."
            value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
          />
        </div>
      </motion.div>

      {/* Category Filter Pills */}
      <motion.div
        className="flex flex-nowrap gap-2 mb-6 overflow-x-auto pb-1 scrollbar-hide"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => { setActiveCategory(cat.value); setCurrentPage(1); }}
            className={`filter-pill flex-shrink-0 ${activeCategory === cat.value ? 'active' : ''}`}
          >
            {cat.label}
          </button>
        ))}
      </motion.div>

      {/* Sort Bar */}
      <div className="sort-bar">
        <span className="count">共 {filteredWines.length} 款酒品</span>
      </div>

      {/* Wine List */}
      <motion.div
        className="space-y-3"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {pagedWines.map((wine) => (
          <motion.div
            key={wine.id}
            variants={itemVariants}
            onClick={() => setSelectedWine(wine)}
          >
            <div className="list-item-card">
              <div className="flex items-center gap-4">
                {/* Image */}
                <div className="card-image">
                  <SafeImage src={wine.image} alt={wine.name} className="w-full h-full object-cover" fallback="🍷" />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="text-base font-medium text-white truncate">{wine.name}</h3>
                      <p className="text-sm text-gold-400 italic font-serif truncate">{wine.nameEn}</p>
                    </div>
                    <button className="star-btn flex-shrink-0" onClick={(e) => e.stopPropagation()}>
                      <Star size={16} />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {wine.taste.slice(0, 4).map((t) => (
                      <span key={t} className={`taste-tag ${tasteColorMap[t] || 'default'}`}>
                        {tasteTranslation[t] || t}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-gray-500 mt-1.5">
                    {wine.type} · {wine.alcohol}% vol
                  </p>
                </div>

                {/* Arrow */}
                <button className="circle-arrow-btn flex-shrink-0" onClick={(e) => e.stopPropagation()}>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Pagination */}
      {totalPages > 1 && (
        <motion.div
          className="flex items-center justify-center mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className="pagination">
            <button
              className="pagination-btn"
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft size={16} />
            </button>
            {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                className={`pagination-btn ${currentPage === page ? 'active' : ''}`}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </button>
            ))}
            {totalPages > 7 && <span className="text-gray-500 px-1">...</span>}
            {totalPages > 7 && (
              <button
                className={`pagination-btn ${currentPage === totalPages ? 'active' : ''}`}
                onClick={() => setCurrentPage(totalPages)}
              >
                {totalPages}
              </button>
            )}
            <button
              className="pagination-btn"
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </motion.div>
      )}

      {/* Bottom Slogan */}
      <div className="page-slogan">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 22h8M12 11v11M12 11c-3 0-4-3-4-6s2-4 4-4 4 1 4 4-1 6-4 6z" />
        </svg>
        <span>品味生活中的微醺时刻</span>
      </div>

      {/* Detail Modal */}
      <AnimatePresenceWrapper>
      {selectedWine && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setSelectedWine(null)}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <motion.div
            className="relative w-full max-w-lg max-h-[85vh] overflow-y-auto"
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="glass-card p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-20 h-28 rounded-xl overflow-hidden flex-shrink-0">
                  <SafeImage src={selectedWine.image} alt={selectedWine.name} className="w-full h-full object-cover" fallback="🍷" />
                </div>
                <div>
                  <h2 className="text-xl font-serif text-white">{selectedWine.name}</h2>
                  <p className="text-gold-400 italic font-serif">{selectedWine.nameEn}</p>
                  <p className="text-sm text-gray-400 mt-1">{selectedWine.type} · {selectedWine.alcohol}% vol</p>
                  <p className="text-sm text-gray-500">{selectedWine.origin}</p>
                </div>
              </div>
              <p className="text-gray-300 text-sm mb-4">{selectedWine.description}</p>
              <div className="space-y-2 text-sm">
                <div><span className="text-gray-500">风味：</span><span className="text-gray-300">{selectedWine.flavor}</span></div>
                <div><span className="text-gray-500">适饮温度：</span><span className="text-gray-300">{selectedWine.temperature}</span></div>
                <div><span className="text-gray-500">推荐场景：</span><span className="text-gray-300">{selectedWine.scene}</span></div>
                <div><span className="text-gray-500">配餐建议：</span><span className="text-gray-300">{selectedWine.pairing}</span></div>
              </div>
              <button
                onClick={() => setSelectedWine(null)}
                className="mt-6 w-full py-2.5 text-gray-400 hover:text-white transition-colors text-sm border border-white/10 rounded-lg hover:bg-white/5"
              >
                关闭
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresenceWrapper>
    </div>
  );
};

export default Wines;
