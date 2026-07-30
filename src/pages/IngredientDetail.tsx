import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Droplet, Package, BookOpen } from 'react-feather';
import GlassCard from '../components/UI/GlassCard';
import SafeImage from '../components/UI/SafeImage';
import { Ingredient } from '../types/ingredient';
import ingredientsData from '../data/ingredients.json';
import cocktailsData from '../data/cocktails.json';
import { Cocktail } from '../types/cocktail';
import { translateCategory } from '../utils/translations';

const IngredientDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [ingredient, setIngredient] = useState<Ingredient | null>(null);

  useEffect(() => {
    const found = (ingredientsData as Ingredient[]).find((i) => i.id === id);
    setIngredient(found || null);
  }, [id]);

  if (!ingredient) {
    return (
      <div className="min-h-screen px-4 md:px-6 py-6">
        <div className="max-w-4xl mx-auto text-center py-20">
          <p className="text-white text-xl mb-4">未找到该材料</p>
          <Link to="/ingredients" className="text-gold-500 hover:text-gold-400">
            返回材料百科
          </Link>
        </div>
      </div>
    );
  }

  const relatedCocktails = (cocktailsData as Cocktail[]).filter((cocktail) =>
    ingredient.cocktails.includes(cocktail.id)
  );

  const pairedIngredients = (ingredientsData as Ingredient[]).filter((i) =>
    ingredient.pairsWith.includes(i.id)
  );

  return (
    <div className="min-h-screen bg-dark-900 px-4 py-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Link
            to="/ingredients"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-4 md:mb-8 transition-colors group min-h-[44px] px-2 -ml-2 rounded-lg active:bg-white/5"
          >
            <motion.span whileHover={{ x: -4 }}>
              <ArrowLeft size={20} />
            </motion.span>
            <span className="text-sm">返回材料百科</span>
          </Link>
        </motion.div>

        {/* Hero Image - shorter on mobile */}
        <motion.div
          className="relative h-[30vh] md:h-[40vh] rounded-2xl overflow-hidden mb-6 md:mb-8"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <SafeImage
              src={ingredient.image}
              alt={ingredient.name}
              className="w-full h-full object-cover"
              fallback="🧴"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5 md:p-8">
            <motion.h1
              className="text-2xl md:text-5xl font-serif text-white mb-1 md:mb-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              {ingredient.name}
            </motion.h1>
            <motion.p
              className="text-base md:text-xl text-gray-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              {ingredient.nameEn}
            </motion.p>
          </div>
        </motion.div>

        {/* Quick Info */}
        <motion.div
          className="grid grid-cols-3 gap-3 md:gap-4 mb-6 md:mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <GlassCard className="text-center p-3 md:p-5">
            <Droplet className="mx-auto mb-1.5 md:mb-2 text-gold-500" size={20} />
            <p className="text-xs md:text-sm text-gray-400">分类</p>
            <p className="text-white font-medium text-sm md:text-base">
              {translateCategory(ingredient.category)}
            </p>
          </GlassCard>
          <GlassCard className="text-center p-3 md:p-5">
            <Package className="mx-auto mb-1.5 md:mb-2 text-gold-500" size={20} />
            <p className="text-xs md:text-sm text-gray-400">储存</p>
            <p className="text-white font-medium text-xs md:text-sm">{ingredient.storageTips}</p>
          </GlassCard>
          <GlassCard className="text-center p-3 md:p-5">
            <BookOpen className="mx-auto mb-1.5 md:mb-2 text-gold-500" size={20} />
            <p className="text-xs md:text-sm text-gray-400">用于</p>
            <p className="text-white font-medium text-sm md:text-base">{ingredient.cocktails.length} 款鸡尾酒</p>
          </GlassCard>
        </motion.div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <GlassCard className="mb-6 md:mb-8">
            <h2 className="text-xl md:text-2xl font-serif text-white mb-3 md:mb-4">简介</h2>
            <p className="text-gray-300 leading-relaxed text-sm md:text-base">{ingredient.description}</p>
          </GlassCard>
        </motion.div>

        {/* Flavor Profile */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <GlassCard className="mb-6 md:mb-8">
            <h2 className="text-xl md:text-2xl font-serif text-white mb-3 md:mb-4">风味特征</h2>
            <div className="flex flex-wrap gap-3">
              {ingredient.flavor.map((flavor) => (
                <span
                  key={flavor}
                  className="px-4 py-2 bg-gold-500/20 text-gold-400 rounded-lg capitalize"
                >
                  {flavor}
                </span>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Pairs With */}
        {pairedIngredients.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <GlassCard className="mb-6 md:mb-8">
              <h2 className="text-xl md:text-2xl font-serif text-white mb-3 md:mb-4">搭配建议</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                {pairedIngredients.map((paired) => (
                  <Link
                    key={paired.id}
                    to={`/ingredients/${paired.id}`}
                    className="flex items-center gap-3 p-3 glass-card-light rounded-lg hover:bg-white/10 transition-colors"
                  >
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-dark-700">
                      <SafeImage src={paired.image} alt={paired.name} className="w-full h-full object-cover" fallback="🧴" />
                    </div>
                    <div>
                      <p className="text-white font-medium">{paired.name}</p>
                      <p className="text-sm text-gray-400">{paired.nameEn}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        )}

        {/* Related Cocktails */}
        {relatedCocktails.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <GlassCard className="mb-6 md:mb-8">
              <h2 className="text-xl md:text-2xl font-serif text-white mb-3 md:mb-4">相关鸡尾酒</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {relatedCocktails.map((cocktail) => (
                  <Link
                    key={cocktail.id}
                    to={`/recipes/${cocktail.id}`}
                    className="flex items-center gap-4 p-4 glass-card-light rounded-lg hover:bg-white/10 transition-colors"
                  >
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-dark-700">
                      <SafeImage src={cocktail.image} alt={cocktail.name} className="w-full h-full object-cover" fallback="🍸" />
                    </div>
                    <div>
                      <p className="text-white font-serif">{cocktail.name}</p>
                      <p className="text-sm text-gray-400">{cocktail.nameEn}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        )}

        {/* Substitutes */}
        {ingredient.substitutes.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <GlassCard>
              <h2 className="text-xl md:text-2xl font-serif text-white mb-3 md:mb-4">替代品</h2>
              <ul className="space-y-3">
                {ingredient.substitutes.map((substitute) => {
                  const subIngredient = (ingredientsData as Ingredient[]).find((i) => i.id === substitute);
                  return subIngredient ? (
                    <li key={substitute}>
                      <Link
                        to={`/ingredients/${substitute}`}
                        className="text-gold-500 hover:text-gold-400 transition-colors"
                      >
                        {subIngredient.name} ({subIngredient.nameEn})
                      </Link>
                    </li>
                  ) : null;
                })}
              </ul>
            </GlassCard>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default IngredientDetail;
