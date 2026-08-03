import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, Search, X, Package } from 'react-feather';
import PageHeader from '../components/UI/PageHeader';
import PageFrame from '../components/Layout/PageFrame';
import SafeImage from '../components/UI/SafeImage';
import GlassCard from '../components/UI/GlassCard';
import GradientButton from '../components/UI/GradientButton';
import AnimatePresenceWrapper from '../components/UI/AnimatePresenceWrapper';
import { useBar } from '../context/BarContext';
import { Ingredient } from '../types/ingredient';
import ingredientsData from '../data/ingredients.json';

const Bar: React.FC = () => {
  const { inventory, addToInventory, removeFromInventory } = useBar();
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [ingredientSearch, setIngredientSearch] = useState('');
  const [selectedIngredient, setSelectedIngredient] = useState<Ingredient | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [formData, setFormData] = useState({ brand: '', quantity: 1, unit: 'ml' });

  const categories = [
    { value: 'all', label: '全部' },
    { value: 'spirit', label: '烈酒' },
    { value: 'whiskey', label: '威士忌' },
    { value: 'rum', label: '朗姆酒' },
    { value: 'liqueur', label: '利口酒' },
    { value: 'mixer', label: '辅料' },
    { value: 'garnish', label: '装饰' },
  ];

  const filteredIngredients = useMemo(() => {
    let results = ingredientsData as Ingredient[];
    if (activeCategory !== 'all') results = results.filter(i => i.category === activeCategory);
    if (ingredientSearch) {
      const q = ingredientSearch.toLowerCase();
      results = results.filter(i => i.name.toLowerCase().includes(q) || i.nameEn.toLowerCase().includes(q));
    }
    return results;
  }, [activeCategory, ingredientSearch]);

  const filteredInventory = useMemo(() => {
    if (!searchQuery) return inventory;
    const q = searchQuery.toLowerCase();
    return inventory.filter((item) => {
      const ingredient = ingredientsData.find((i) => i.id === item.ingredientId);
      return ingredient?.name?.toLowerCase().includes(q) || ingredient?.nameEn?.toLowerCase().includes(q) || item.brand.toLowerCase().includes(q);
    });
  }, [inventory, searchQuery]);

  const handleAddItem = () => {
    if (!selectedIngredient) return;
    addToInventory({
      ingredientId: selectedIngredient.id,
      brand: formData.brand,
      quantity: formData.quantity || 1,
      unit: formData.unit,
      purchaseDate: new Date().toISOString(),
    });
    setSelectedIngredient(null);
    setFormData({ brand: '', quantity: 0, unit: 'ml' });
    setShowAddForm(false);
  };

  const getIngredientInfo = (ingredientId: string) => {
    return (ingredientsData as Ingredient[]).find(i => i.id === ingredientId);
  };

  return (
    <PageFrame>
      <PageHeader
        title="我的酒柜"
        titleEn="My Bar"
        subtitle={inventory.length > 0 ? `已有 ${inventory.length} 种材料` : '开始添加你的调酒材料吧'}
        icon={<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>}
      >
        <motion.button
          className="btn-dark mt-3"
          onClick={() => setShowAddForm(true)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Plus size={16} /> 添加材料
        </motion.button>
      </PageHeader>

      {/* Search */}
      <motion.div className="mb-6" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
        <div className="search-pill">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="搜索酒柜中的材料..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white">
              <X size={16} />
            </button>
          )}
        </div>
      </motion.div>

      {/* Add Form Modal */}
      <AnimatePresenceWrapper>
        {showAddForm && (
          <motion.div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowAddForm(false)} />
            <motion.div className="relative w-full md:max-w-2xl max-h-[90vh] md:max-h-[80vh] overflow-hidden mobile-bottom-sheet md:rounded-2xl" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}>
              <GlassCard className="overflow-hidden">
                {/* Drag handle for mobile */}
                <div className="md:hidden flex justify-center pb-2">
                  <div className="w-9 h-1 bg-white/15 rounded-full" />
                </div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-serif text-white">添加到酒柜</h2>
                  <button onClick={() => setShowAddForm(false)} className="p-2.5 text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center">
                    <X size={20} />
                  </button>
                </div>

                <div className="mb-4">
                  <div className="relative mb-3">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    <input
                      type="text"
                      value={ingredientSearch}
                      onChange={(e) => setIngredientSearch(e.target.value)}
                      placeholder="搜索材料名称..."
                      className="w-full glass-input rounded-lg py-2 px-4 pl-10 text-white text-sm focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {categories.map(cat => (
                      <button
                        key={cat.value}
                        onClick={() => setActiveCategory(cat.value)}
                        className={`filter-pill text-xs ${activeCategory === cat.value ? 'active' : ''}`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-h-48 overflow-y-auto pr-1">
                    {filteredIngredients.map((ingredient) => (
                      <button
                        key={ingredient.id}
                        onClick={() => { setSelectedIngredient(ingredient); setFormData({ ...formData, quantity: 1 }); }}
                        className={`flex items-center gap-2 p-2 rounded-lg text-left text-sm transition-all ${
                          selectedIngredient?.id === ingredient.id
                            ? 'bg-gold-500/20 border border-gold-500 text-white'
                            : 'bg-dark-700 border border-transparent text-gray-300 hover:bg-dark-600 hover:border-white/10'
                        }`}
                      >
                        <div className="w-8 h-8 rounded-md overflow-hidden flex-shrink-0 bg-dark-600">
                          <SafeImage src={ingredient.image} alt={ingredient.name} className="w-full h-full object-cover" fallback="🧴" />
                        </div>
                        <span className="truncate">{ingredient.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {selectedIngredient && (
                  <motion.div className="mb-4 p-3 bg-dark-700/50 rounded-lg border border-white/10" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-dark-700">
                        <SafeImage src={selectedIngredient.image} alt={selectedIngredient.name} className="w-full h-full object-cover" fallback="🧴" />
                      </div>
                      <div>
                        <p className="text-white font-medium">{selectedIngredient.name}</p>
                        <p className="text-sm text-gray-400">{selectedIngredient.nameEn}</p>
                      </div>
                    </div>
                  </motion.div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="block text-gray-400 mb-2 text-sm">品牌（可选）</label>
                    <input type="text" value={formData.brand} onChange={(e) => setFormData({ ...formData, brand: e.target.value })} className="w-full glass-input rounded-lg py-2 px-4 text-white text-sm focus:outline-none" placeholder="如：杰克丹尼" />
                  </div>
                  <div>
                    <label className="block text-gray-400 mb-2 text-sm">数量</label>
                    <input type="number" value={formData.quantity || ''} onChange={(e) => setFormData({ ...formData, quantity: Number(e.target.value) })} className="w-full glass-input rounded-lg py-2 px-4 text-white text-sm focus:outline-none" min="0" placeholder="1" />
                  </div>
                  <div>
                    <label className="block text-gray-400 mb-2 text-sm">单位</label>
                    <select value={formData.unit} onChange={(e) => setFormData({ ...formData, unit: e.target.value })} className="w-full glass-input rounded-lg py-2 px-4 text-white text-sm focus:outline-none">
                      <option value="ml">毫升 (ml)</option>
                      <option value="oz">盎司 (oz)</option>
                      <option value="l">升 (l)</option>
                      <option value="bottle">瓶</option>
                      <option value="piece">个</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-3">
                  <GradientButton onClick={handleAddItem} disabled={!selectedIngredient}>添加到酒柜</GradientButton>
                  <button onClick={() => setShowAddForm(false)} className="px-6 py-2 text-gray-400 hover:text-white transition-colors min-h-[48px]">取消</button>
                </div>
              </GlassCard>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresenceWrapper>

      {/* Inventory List */}
      <div className="space-y-3">
        {filteredInventory.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <GlassCard className="text-center py-16">
              <Package className="mx-auto mb-4 text-gray-600" size={48} />
              <p className="text-gray-400 text-lg mb-2">{inventory.length === 0 ? '酒柜空空如也' : '没有找到匹配的材料'}</p>
              <p className="text-gray-500 text-sm mb-6">{inventory.length === 0 ? '添加你拥有的调酒材料，看看能调什么酒' : '试试其他关键词'}</p>
              {inventory.length === 0 && (
                <GradientButton onClick={() => setShowAddForm(true)}>
                  <Plus size={18} className="mr-2" /> 添加第一种材料
                </GradientButton>
              )}
            </GlassCard>
          </motion.div>
        ) : (
          filteredInventory.map((item, index) => {
            const ingredient = getIngredientInfo(item.ingredientId);
            return (
              <motion.div key={item.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.04 }}>
                <div className="list-item-card group">
                  <div className="flex items-center gap-4">
                    <div className="card-image" style={{ width: '56px', height: '56px', borderRadius: '12px' }}>
                      <SafeImage src={ingredient?.image || ''} alt={ingredient?.name || ''} className="w-full h-full object-cover" fallback="🧴" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white font-medium truncate">{ingredient?.name || '未知材料'}</h3>
                      <p className="text-sm text-gray-400 truncate">{item.brand || ingredient?.nameEn || ''}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-gold-500 font-medium">{item.quantity} <span className="text-sm">{item.unit}</span></p>
                      <p className="text-xs text-gray-500">{new Date(item.purchaseDate).toLocaleDateString('zh-CN')}</p>
                    </div>
                    <button onClick={() => removeFromInventory(item.id)} className="p-2 text-gray-500 hover:text-red-500 rounded-lg hover:bg-red-500/10 transition-all">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </div>

      {/* Stats */}
      {inventory.length > 0 && (
        <motion.div className="mt-8 grid grid-cols-3 gap-4" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <GlassCard className="text-center">
            <p className="text-2xl font-bold text-gold-500">{inventory.length}</p>
            <p className="text-sm text-gray-400">材料种类</p>
          </GlassCard>
          <GlassCard className="text-center">
            <p className="text-2xl font-bold text-gold-500">{new Set(inventory.map(i => getIngredientInfo(i.ingredientId)?.category)).size}</p>
            <p className="text-sm text-gray-400">分类覆盖</p>
          </GlassCard>
          <GlassCard className="text-center">
            <p className="text-2xl font-bold text-gold-500">{inventory.length >= 3 ? '✓' : '—'}</p>
            <p className="text-sm text-gray-400">准备就绪</p>
          </GlassCard>
        </motion.div>
      )}

      <div className="page-slogan">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 22h8M12 11v11M12 11c-3 0-4-3-4-6s2-4 4-4 4 1 4 4-1 6-4 6z" />
        </svg>
        <span>管理你的调酒宝藏</span>
      </div>
    </PageFrame>
  );
};

export default Bar;
