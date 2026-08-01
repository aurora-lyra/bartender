import React, { useEffect, useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, BarChart2, Droplet, Wind, Heart, MapPin, ArrowRight } from 'react-feather';
import GlassCard from '../components/UI/GlassCard';
import SafeImage from '../components/UI/SafeImage';
import { Cocktail } from '../types/cocktail';
import cocktailsData from '../data/cocktails.json';
import { getSimilarCocktails } from '../services/aiService';
import {
  translateBaseSpirit,
  translateDifficulty,
  translateColor,
  translateTaste,
} from '../utils/translations';

const RecipeDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [cocktail, setCocktail] = useState<Cocktail | null>(null);

  useEffect(() => {
    const found = (cocktailsData as Cocktail[]).find((c) => c.id === id);
    setCocktail(found || null);
  }, [id]);

  const similarCocktails = useMemo(() => {
    if (!cocktail) return [];
    return getSimilarCocktails(cocktail.id, 4);
  }, [cocktail]);

  if (!cocktail) {
    return (
      <div className="min-h-screen px-4 md:px-6 py-6">
        <div className="max-w-4xl mx-auto text-center py-20">
          <p className="text-white text-xl mb-4">未找到该鸡尾酒</p>
          <Link to="/recipes" className="text-gold-500 hover:text-gold-400">
            返回酒谱库
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 md:px-6 py-4 md:py-6">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <Link
            to="/recipes"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-4 md:mb-8 transition-colors min-h-[44px] px-2 -ml-2 rounded-lg active:bg-white/5"
          >
            <ArrowLeft size={20} />
            <span className="text-sm">返回酒谱库</span>
          </Link>
        </motion.div>

        {/* Hero Image - shorter on mobile */}
        <motion.div
          className="relative h-[35vh] md:h-[50vh] rounded-2xl overflow-hidden mb-6 md:mb-8"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <SafeImage
            src={cocktail.image}
            alt={cocktail.name}
            className="absolute inset-0 w-full h-full object-cover"
            fallback="🍸"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5 md:p-8">
            <motion.h1
              className="text-2xl md:text-5xl font-serif text-white mb-1 md:mb-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              {cocktail.name}
            </motion.h1>
            <motion.p
              className="text-base md:text-xl text-gray-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              {cocktail.nameEn}
            </motion.p>
          </div>
        </motion.div>

        {/* Description */}
        {cocktail.description && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <GlassCard className="mb-6 md:mb-8">
              <p className="text-gray-300 leading-relaxed text-base md:text-lg">{cocktail.description}</p>
            </GlassCard>
          </motion.div>
        )}

        {/* Tags */}
        <motion.div
          className="flex flex-wrap gap-2 mb-6 md:mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {cocktail.taste.map((t) => (
            <span key={t} className="px-3 py-1 bg-gold-500/20 text-gold-400 rounded-full text-sm">
              {translateTaste(t)}
            </span>
          ))}
          {cocktail.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="px-3 py-1 bg-white/10 text-gray-300 rounded-full text-sm">
              {tag}
            </span>
          ))}
        </motion.div>

        {/* Quick Info */}
        <motion.div
          className="grid grid-cols-3 gap-3 md:gap-4 mb-6 md:mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <GlassCard className="text-center p-3 md:p-5">
            <Clock className="mx-auto mb-1.5 md:mb-2 text-gold-500" size={20} />
            <p className="text-xs md:text-sm text-gray-400">难度</p>
            <p className="text-white font-medium text-sm md:text-base">{translateDifficulty(cocktail.difficulty)}</p>
          </GlassCard>
          <GlassCard className="text-center p-3 md:p-5">
            <Droplet className="mx-auto mb-1.5 md:mb-2 text-gold-500" size={20} />
            <p className="text-xs md:text-sm text-gray-400">基酒</p>
            <p className="text-white font-medium text-sm md:text-base">{translateBaseSpirit(cocktail.baseSpirit)}</p>
          </GlassCard>
          <GlassCard className="text-center p-3 md:p-5">
            <BarChart2 className="mx-auto mb-1.5 md:mb-2 text-gold-500" size={20} />
            <p className="text-xs md:text-sm text-gray-400">颜色</p>
            <p className="text-white font-medium text-sm md:text-base">{translateColor(cocktail.color)}</p>
          </GlassCard>
        </motion.div>

        {/* Aroma, Taste, Style, Scene - enjoycocktail style */}
        {(cocktail.aroma || cocktail.tasteDesc || cocktail.style || cocktail.scene) && (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 mb-6 md:mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {cocktail.aroma && (
              <GlassCard>
                <div className="flex items-center gap-2 mb-2">
                  <Wind size={18} className="text-gold-500" />
                  <h3 className="text-white font-medium">香气</h3>
                </div>
                <p className="text-gray-400 text-sm">{cocktail.aroma}</p>
              </GlassCard>
            )}
            {cocktail.tasteDesc && (
              <GlassCard>
                <div className="flex items-center gap-2 mb-2">
                  <Heart size={18} className="text-gold-500" />
                  <h3 className="text-white font-medium">口感</h3>
                </div>
                <p className="text-gray-400 text-sm">{cocktail.tasteDesc}</p>
              </GlassCard>
            )}
            {cocktail.style && (
              <GlassCard>
                <div className="flex items-center gap-2 mb-2">
                  <BarChart2 size={18} className="text-gold-500" />
                  <h3 className="text-white font-medium">风格</h3>
                </div>
                <p className="text-gray-400 text-sm">{cocktail.style}</p>
              </GlassCard>
            )}
            {cocktail.scene && (
              <GlassCard>
                <div className="flex items-center gap-2 mb-2">
                  <MapPin size={18} className="text-gold-500" />
                  <h3 className="text-white font-medium">推荐场景</h3>
                </div>
                <p className="text-gray-400 text-sm">{cocktail.scene}</p>
              </GlassCard>
            )}
          </motion.div>
        )}

        {/* Ingredients */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <GlassCard className="mb-6 md:mb-8">
            <h2 className="text-xl md:text-2xl font-serif text-white mb-3 md:mb-4">原料</h2>
            <ul className="space-y-2 md:space-y-3">
              {cocktail.ingredients.map((ingredient, index) => (
                <motion.li
                  key={ingredient.id}
                  className="flex items-center justify-between py-2.5 md:py-3 border-b border-white/5 last:border-0"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.05 }}
                >
                  <span className="text-gray-300 text-sm md:text-base">{ingredient.name}</span>
                  <span className="text-gold-500 font-medium text-sm md:text-base">
                    {ingredient.amount} {ingredient.unit}
                    {ingredient.optional && (
                      <span className="text-gray-500 text-xs ml-2">(可选)</span>
                    )}
                  </span>
                </motion.li>
              ))}
            </ul>
          </GlassCard>
        </motion.div>

        {/* Instructions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <GlassCard className="mb-6 md:mb-8">
            <h2 className="text-xl md:text-2xl font-serif text-white mb-3 md:mb-4">制作方法</h2>
            <ol className="space-y-3 md:space-y-4">
              {cocktail.instructions.map((step, index) => (
                <motion.li
                  key={`step-${index}`}
                  className="flex gap-3 md:gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: Math.min(0.6 + index * 0.1, 1.4) }}
                >
                  <span className="flex-shrink-0 w-7 h-7 md:w-8 md:h-8 bg-gradient-to-br from-gold-500 to-gold-600 rounded-full flex items-center justify-center text-white font-bold text-xs md:text-sm shadow-lg shadow-gold-500/20">
                    {index + 1}
                  </span>
                  <p className="text-gray-300 text-sm md:text-base pt-0.5">{step}</p>
                </motion.li>
              ))}
            </ol>
          </GlassCard>
        </motion.div>

        {/* Variations */}
        {cocktail.variations && cocktail.variations.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <GlassCard className="mb-6 md:mb-8">
              <h2 className="text-xl md:text-2xl font-serif text-white mb-3 md:mb-4">配方变种</h2>
              <div className="space-y-6">
                {cocktail.variations.map((variation, index) => (
                  <div key={`variation-${variation.name}-${index}`} className="p-4 glass-card-light rounded-xl">
                    <h3 className="text-lg font-serif text-white mb-2">{variation.name}</h3>
                    <p className="text-gray-400 mb-3">{variation.description}</p>
                    <ul className="space-y-2">
                      {variation.ingredients.map((ingredient) => (
                        <li key={ingredient.id} className="flex items-center justify-between text-sm">
                          <span className="text-gray-300">{ingredient.name}</span>
                          <span className="text-gold-500">{ingredient.amount} {ingredient.unit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        )}

        {/* Similar Cocktails */}
        {similarCocktails.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <GlassCard className="mb-6 md:mb-8">
              <h2 className="text-lg md:text-xl font-serif text-white mb-3 md:mb-4">相似推荐</h2>
              <p className="text-gray-400 text-sm mb-4">根据风味和基酒为你找到的相似鸡尾酒</p>
              <div className="space-y-3">
                {similarCocktails.map((rec, index) => {
                  const targetCocktail = (cocktailsData as Cocktail[]).find(c => c.name === rec.name);
                  return (
                    <motion.div
                      key={rec.name}
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.7 + index * 0.08 }}
                    >
                      <Link
                        to={targetCocktail ? `/recipes/${targetCocktail.id}` : '#'}
                        className="flex items-center gap-4 p-3 glass-card-light rounded-xl hover:bg-white/10 transition-colors group"
                      >
                        <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-dark-700">
                          <SafeImage
                            src={targetCocktail?.image || ''}
                            alt={rec.name}
                            className="w-full h-full object-cover"
                            fallback="🍸"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <h3 className="text-white font-medium truncate">{rec.name}</h3>
                            <span className="text-xs text-gray-500">{rec.nameEn}</span>
                          </div>
                          <p className="text-gray-400 text-sm truncate">{rec.reason}</p>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className="text-xs text-gold-500">{Math.round(rec.confidence * 100)}%</span>
                          <ArrowRight size={14} className="text-gray-500 group-hover:text-gold-500 transition-colors" />
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </GlassCard>
          </motion.div>
        )}

        {/* Actions */}
        <motion.div
          className="flex gap-3 md:gap-4 pb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <Link to="/measurement" className="btn-dark py-3 px-6 text-sm md:text-base min-h-[48px] flex items-center">
            换算用量
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default RecipeDetail;
