import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'react-feather';
import PageHeader from '../components/UI/PageHeader';
import PageFrame from '../components/Layout/PageFrame';
import GlassCard from '../components/UI/GlassCard';
import { Cocktail } from '../types/cocktail';
import cocktailsData from '../data/cocktails.json';
import { scaleIngredients, convertUnit, getHouseholdEquivalent } from '../utils/calculations';

const cocktails: Cocktail[] = cocktailsData as Cocktail[];

const Measurement: React.FC = () => {
  const [selectedCocktail, setSelectedCocktail] = useState<Cocktail | null>(null);
  const [baseAmount, setBaseAmount] = useState<number>(60);
  const [baseUnit, setBaseUnit] = useState<string>('ml');
  const [scaledIngredients, setScaledIngredients] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCocktails = cocktails.filter(c =>
    !searchQuery || c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.nameEn.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCocktailSelect = (cocktail: Cocktail) => {
    setSelectedCocktail(cocktail);
    const scaled = scaleIngredients(cocktail.ingredients, baseAmount, baseUnit);
    setScaledIngredients(scaled);
  };

  const handleAmountChange = (amount: number) => {
    setBaseAmount(amount);
    if (selectedCocktail) {
      const scaled = scaleIngredients(selectedCocktail.ingredients, amount, baseUnit);
      setScaledIngredients(scaled);
    }
  };

  const handleUnitChange = (unit: string) => {
    setBaseUnit(unit);
    if (selectedCocktail) {
      const scaled = scaleIngredients(selectedCocktail.ingredients, baseAmount, unit);
      setScaledIngredients(scaled);
    }
  };

  return (
    <PageFrame>
      <PageHeader
        title="计量助手"
        titleEn="Measurement"
        subtitle="智能换算材料用量比例"
        icon={<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20V10"/><path d="M18 20V4"/><path d="M6 20v-4"/></svg>}
      />

      {/* Cocktail Selection */}
      <GlassCard className="mb-6">
        <h2 className="text-lg font-serif text-white mb-4">选择鸡尾酒</h2>
        <div className="search-pill mb-4">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="搜索鸡尾酒..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 max-h-64 overflow-y-auto">
          {filteredCocktails.map((cocktail) => (
            <button
              key={cocktail.id}
              onClick={() => handleCocktailSelect(cocktail)}
              className={`p-3 rounded-xl text-left transition-all text-sm min-h-[52px] ${
                selectedCocktail?.id === cocktail.id
                  ? 'bg-gold-500/20 border border-gold-500 text-white'
                  : 'bg-dark-700/50 border border-transparent text-gray-300 hover:bg-dark-600 hover:border-white/10 active:bg-dark-600'
              }`}
            >
              <p className="font-medium truncate">{cocktail.name}</p>
              <p className="text-xs opacity-60 truncate">{cocktail.nameEn}</p>
            </button>
          ))}
        </div>
      </GlassCard>

      {/* Amount Input */}
      {selectedCocktail && (
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
          <GlassCard className="mb-6">
            <h2 className="text-lg font-serif text-white mb-4">设置基酒用量</h2>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-gray-400 mb-2 text-sm">用量</label>
                <input
                  type="number"
                  value={baseAmount}
                  onChange={(e) => handleAmountChange(Number(e.target.value))}
                  className="w-full glass-input rounded-lg py-2.5 px-4 text-white focus:outline-none"
                  min="1"
                />
              </div>
              <div className="flex-1">
                <label className="block text-gray-400 mb-2 text-sm">单位</label>
                <select
                  value={baseUnit}
                  onChange={(e) => handleUnitChange(e.target.value)}
                  className="w-full glass-input rounded-lg py-2.5 px-4 text-white focus:outline-none"
                >
                  <option value="ml">毫升 (ml)</option>
                  <option value="oz">盎司 (oz)</option>
                  <option value="cl">厘升 (cl)</option>
                  <option value="cup">杯 (cup)</option>
                </select>
              </div>
            </div>
          </GlassCard>

          <GlassCard>
            <h2 className="text-lg font-serif text-white mb-4">换算后的材料用量</h2>
            <div className="space-y-3">
              {scaledIngredients.map((ingredient, index) => (
                <div key={`ing-${index}`} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
                  <div>
                    <p className="text-white text-sm">{ingredient.name}</p>
                    <p className="text-xs text-gray-400">
                      约 {getHouseholdEquivalent(
                        ingredient.unit === 'ml' ? ingredient.amount : (() => { try { return convertUnit(ingredient.amount, ingredient.unit, 'ml'); } catch { return ingredient.amount; } })()
                      )}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-gold-500 font-medium text-sm">{ingredient.amount} {ingredient.unit}</p>
                    {ingredient.optional && <p className="text-xs text-gray-500">可选</p>}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-4 border-t border-white/10">
              <p className="text-gray-500 text-xs">提示：如果没有 {baseUnit} 量杯，可以参考上方的家庭常用量具换算。</p>
            </div>
          </GlassCard>
        </motion.div>
      )}

      <div className="page-slogan">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 22h8M12 11v11M12 11c-3 0-4-3-4-6s2-4 4-4 4 1 4 4-1 6-4 6z" />
        </svg>
        <span>精准调配，完美口感</span>
      </div>
    </PageFrame>
  );
};

export default Measurement;
