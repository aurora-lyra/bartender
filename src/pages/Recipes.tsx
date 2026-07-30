import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, ChevronLeft, ChevronRight, Search } from 'react-feather';
import PageHeader from '../components/UI/PageHeader';
import SafeImage from '../components/UI/SafeImage';
import { Cocktail } from '../types/cocktail';
import cocktailsData from '../data/cocktails.json';
import {
  translateBaseSpirit,
  translateDifficulty,
  translateTastes,
  getBaseSpiritOptions,
} from '../utils/translations';

const Recipes: React.FC = () => {
  const [cocktails, setCocktails] = useState<Cocktail[]>([]);
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 12;

  useEffect(() => {
    setCocktails(cocktailsData as Cocktail[]);
  }, []);

  const filterOptions = getBaseSpiritOptions();

  const tasteColorMap: Record<string, string> = {
    sweet: 'sweet', fruity: 'fruity', refreshing: 'refreshing',
    light: 'refreshing', citrus: 'fruity', floral: 'floral',
    herbal: 'herbal', bitter: 'bitter', creamy: 'creamy',
    tropical: 'fruity', sour: 'sour', strong: 'strong',
    smooth: 'creamy', elegant: 'floral', spiced: 'spiced',
    rich: 'strong', mint: 'refreshing', coffee: 'spiced',
    smoky: 'strong', spicy: 'sweet',
  };

  const filteredCocktails = useMemo(() => {
    let result = cocktails;
    if (activeFilter !== 'all') {
      result = result.filter(c => c.baseSpirit.toLowerCase() === activeFilter.toLowerCase());
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(c =>
        c.name.toLowerCase().includes(q) ||
        c.nameEn.toLowerCase().includes(q) ||
        c.tags.some(tag => tag.toLowerCase().includes(q)) ||
        c.taste.some(t => t.toLowerCase().includes(q)) ||
        translateBaseSpirit(c.baseSpirit).includes(searchQuery)
      );
    }
    return result;
  }, [cocktails, activeFilter, searchQuery]);

  const totalPages = Math.ceil(filteredCocktails.length / pageSize);
  const pagedCocktails = filteredCocktails.slice((currentPage - 1) * pageSize, currentPage * pageSize);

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
        title="酒谱库"
        titleEn="Cocktail Recipes"
        subtitle="探索经典鸡尾酒配方大全，从入门到精通"
        icon={<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 8l4 8H3l4-8"/><path d="M12 2v6"/><circle cx="12" cy="16" r="2"/></svg>}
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
            placeholder="搜索鸡尾酒名称、口味、基酒..."
            value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
          />
        </div>
      </motion.div>

      {/* Filter Pills */}
      <motion.div
        className="flex flex-nowrap gap-2 mb-6 overflow-x-auto pb-1 scrollbar-hide"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {filterOptions.map((option) => (
          <button
            key={option.value}
            onClick={() => { setActiveFilter(option.value); setCurrentPage(1); }}
            className={`filter-pill flex-shrink-0 ${activeFilter === option.value ? 'active' : ''}`}
          >
            {option.label}
          </button>
        ))}
      </motion.div>

      {/* Sort Bar */}
      <div className="sort-bar">
        <span className="count">共 {filteredCocktails.length} 款鸡尾酒</span>
      </div>

      {/* Cocktail Grid */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {pagedCocktails.map((cocktail) => (
          <motion.div key={cocktail.id} variants={itemVariants}>
            <Link to={`/recipes/${cocktail.id}`}>
              <div className="list-item-card">
                <div className="flex items-center gap-4">
                  <div className="card-image" style={{ height: '90px' }}>
                    <SafeImage src={cocktail.image} alt={cocktail.name} className="w-full h-full object-cover" fallback="🍸" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="text-base font-medium text-white truncate">{cocktail.name}</h3>
                        <p className="text-sm text-gold-400 italic font-serif truncate">{cocktail.nameEn}</p>
                      </div>
                      <button className="star-btn flex-shrink-0" onClick={(e) => e.preventDefault()}>
                        <Star size={16} />
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      <span className="taste-tag default">{translateBaseSpirit(cocktail.baseSpirit)}</span>
                      <span className="taste-tag default">{translateDifficulty(cocktail.difficulty)}</span>
                      {cocktail.taste.slice(0, 2).map((t) => (
                        <span key={t} className={`taste-tag ${tasteColorMap[t] || 'default'}`}>{translateTastes([t])[0]}</span>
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
      {filteredCocktails.length === 0 && (
        <motion.div className="text-center py-16" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <p className="text-gray-400 text-lg mb-4">没有找到符合条件的鸡尾酒</p>
          <button
            onClick={() => { setActiveFilter('all'); setSearchQuery(''); setCurrentPage(1); }}
            className="btn-outlined"
          >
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
        <span>调一杯属于你的故事</span>
      </div>
    </div>
  );
};

export default Recipes;
