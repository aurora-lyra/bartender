import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, ChevronLeft, ChevronRight, Search } from 'react-feather';
import PageHeader from '../components/UI/PageHeader';
import SafeImage from '../components/UI/SafeImage';
import { Ingredient } from '../types/ingredient';
import ingredientsData from '../data/ingredients.json';
import { translateCategory } from '../utils/translations';

const Ingredients: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 12;

  const categories = [
    { value: 'all', label: '全部' },
    { value: 'spirit', label: '烈酒' },
    { value: 'liqueur', label: '利口酒' },
    { value: 'mixer', label: '调酒辅料' },
    { value: 'garnish', label: '装饰物' },
    { value: 'bitters', label: '苦精' },
    { value: 'wine', label: '葡萄酒' },
    { value: 'whiskey', label: '威士忌' },
    { value: 'rum', label: '朗姆酒' },
    { value: 'brandy', label: '白兰地' },
  ];

  const flavorColorMap: Record<string, string> = {
    sweet: 'sweet', fruity: 'fruity', refreshing: 'refreshing',
    light: 'refreshing', citrus: 'fruity', floral: 'floral',
    herbal: 'herbal', bitter: 'bitter', creamy: 'creamy',
    tropical: 'fruity', sour: 'sour', strong: 'strong',
    smooth: 'creamy', elegant: 'floral', spiced: 'spiced',
    rich: 'strong', mint: 'refreshing', coffee: 'spiced',
    smoky: 'strong', spicy: 'sweet', warm: 'spiced',
    nutty: 'creamy', earthy: 'herbal', dry: 'bitter',
  };

  const filteredIngredients = useMemo(() => {
    return (ingredientsData as Ingredient[]).filter((ingredient) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !searchQuery ||
        ingredient.name.toLowerCase().includes(q) ||
        ingredient.nameEn.toLowerCase().includes(q) ||
        ingredient.flavor.some(f => f.toLowerCase().includes(q)) ||
        translateCategory(ingredient.category).includes(searchQuery);
      const matchesCategory =
        activeCategory === 'all' || ingredient.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  const totalPages = Math.ceil(filteredIngredients.length / pageSize);
  const pagedIngredients = filteredIngredients.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.04 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] } },
  };

  return (
    <div className="min-h-screen px-4 md:px-6 py-6 max-w-7xl mx-auto">
      <PageHeader
        title="材料百科"
        titleEn="Ingredients"
        subtitle="了解各种烈酒、利口酒和调酒辅料"
        icon={<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>}
      />

      {/* Search */}
      <motion.div className="mb-6" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
        <div className="search-pill">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="搜索材料名称、英文名、风味..."
            value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
          />
        </div>
      </motion.div>

      {/* Filter Pills */}
      <motion.div className="flex flex-nowrap gap-2 mb-6 overflow-x-auto pb-1 scrollbar-hide" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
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
        <span className="count">共 {filteredIngredients.length} 种材料</span>
      </div>

      {/* Ingredients Grid */}
      <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" variants={containerVariants} initial="hidden" animate="visible">
        {pagedIngredients.map((ingredient) => (
          <motion.div key={ingredient.id} variants={itemVariants}>
            <Link to={`/ingredients/${ingredient.id}`}>
              <div className="list-item-card">
                <div className="flex items-center gap-4">
                  <div className="card-image" style={{ height: '90px' }}>
                    <SafeImage src={ingredient.image} alt={ingredient.name} className="w-full h-full object-cover" fallback="🧴" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="text-base font-medium text-white truncate">{ingredient.name}</h3>
                        <p className="text-sm text-gold-400 italic font-serif truncate">{ingredient.nameEn}</p>
                      </div>
                      <button className="star-btn flex-shrink-0" onClick={(e) => e.preventDefault()}>
                        <Star size={16} />
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      <span className="taste-tag default">{translateCategory(ingredient.category)}</span>
                      {ingredient.flavor.slice(0, 3).map((f) => (
                        <span key={f} className={`taste-tag ${flavorColorMap[f.toLowerCase()] || 'default'}`}>{f}</span>
                      ))}
                    </div>
                  </div>
                  <div className="circle-arrow-btn flex-shrink-0">
                    <ArrowRight size={16} />
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      {/* Empty State */}
      {filteredIngredients.length === 0 && (
        <motion.div className="text-center py-16" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <p className="text-gray-400 text-lg mb-4">没有找到材料</p>
          <button onClick={() => { setActiveCategory('all'); setSearchQuery(''); setCurrentPage(1); }} className="btn-outlined">
            清除筛选
          </button>
        </motion.div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <motion.div className="flex items-center justify-center mt-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
          <div className="pagination">
            <button className="pagination-btn" onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}>
              <ChevronLeft size={16} />
            </button>
            {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => i + 1).map((page) => (
              <button key={page} className={`pagination-btn ${currentPage === page ? 'active' : ''}`} onClick={() => setCurrentPage(page)}>
                {page}
              </button>
            ))}
            {totalPages > 7 && <span className="text-gray-500 px-1">...</span>}
            {totalPages > 7 && (
              <button className={`pagination-btn ${currentPage === totalPages ? 'active' : ''}`} onClick={() => setCurrentPage(totalPages)}>
                {totalPages}
              </button>
            )}
            <button className="pagination-btn" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}>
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
        <span>探索每一味材料的灵魂</span>
      </div>
    </div>
  );
};

export default Ingredients;
