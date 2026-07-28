import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Users, BarChart2 } from 'react-feather';
import GlassCard from '../components/UI/GlassCard';
import GradientButton from '../components/UI/GradientButton';
import { Cocktail } from '../types/cocktail';
import cocktailsData from '../data/cocktails.json';

const RecipeDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [cocktail, setCocktail] = useState<Cocktail | null>(null);

  useEffect(() => {
    const found = (cocktailsData as Cocktail[]).find((c) => c.id === id);
    setCocktail(found || null);
  }, [id]);

  if (!cocktail) {
    return (
      <div className="min-h-screen bg-dark-900 p-8">
        <div className="max-w-4xl mx-auto">
          <p className="text-white text-xl">Cocktail not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-900 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link
          to="/recipes"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Recipes
        </Link>

        {/* Hero Image */}
        <motion.div
          className="relative h-[50vh] rounded-2xl overflow-hidden mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${cocktail.image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <h1 className="text-4xl md:text-5xl font-serif text-white mb-2">
              {cocktail.name}
            </h1>
            <p className="text-xl text-gray-300">{cocktail.nameEn}</p>
          </div>
        </motion.div>

        {/* Quick Info */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <GlassCard className="text-center">
            <Clock className="mx-auto mb-2 text-gold-500" size={24} />
            <p className="text-sm text-gray-400">Difficulty</p>
            <p className="text-white font-medium capitalize">{cocktail.difficulty}</p>
          </GlassCard>
          <GlassCard className="text-center">
            <Users className="mx-auto mb-2 text-gold-500" size={24} />
            <p className="text-sm text-gray-400">Base Spirit</p>
            <p className="text-white font-medium capitalize">{cocktail.baseSpirit}</p>
          </GlassCard>
          <GlassCard className="text-center">
            <BarChart2 className="mx-auto mb-2 text-gold-500" size={24} />
            <p className="text-sm text-gray-400">Color</p>
            <p className="text-white font-medium capitalize">{cocktail.color}</p>
          </GlassCard>
        </div>

        {/* Ingredients */}
        <GlassCard className="mb-8">
          <h2 className="text-2xl font-serif text-white mb-4">Ingredients</h2>
          <ul className="space-y-3">
            {cocktail.ingredients.map((ingredient) => (
              <li
                key={ingredient.id}
                className="flex items-center justify-between py-2 border-b border-white/5 last:border-0"
              >
                <span className="text-gray-300">{ingredient.name}</span>
                <span className="text-gold-500 font-medium">
                  {ingredient.amount} {ingredient.unit}
                  {ingredient.optional && (
                    <span className="text-gray-500 text-sm ml-2">(optional)</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </GlassCard>

        {/* Instructions */}
        <GlassCard className="mb-8">
          <h2 className="text-2xl font-serif text-white mb-4">Instructions</h2>
          <ol className="space-y-4">
            {cocktail.instructions.map((step, index) => (
              <li key={index} className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 bg-gold-500 rounded-full flex items-center justify-center text-white font-bold">
                  {index + 1}
                </span>
                <p className="text-gray-300 pt-1">{step}</p>
              </li>
            ))}
          </ol>
        </GlassCard>

        {/* Variations */}
        {cocktail.variations.length > 0 && (
          <GlassCard className="mb-8">
            <h2 className="text-2xl font-serif text-white mb-4">Variations</h2>
            <div className="space-y-6">
              {cocktail.variations.map((variation, index) => (
                <div key={index} className="p-4 bg-dark-700 rounded-lg">
                  <h3 className="text-lg font-serif text-white mb-2">{variation.name}</h3>
                  <p className="text-gray-400 mb-3">{variation.description}</p>
                  <ul className="space-y-2">
                    {variation.ingredients.map((ingredient) => (
                      <li
                        key={ingredient.id}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="text-gray-300">{ingredient.name}</span>
                        <span className="text-gold-500">
                          {ingredient.amount} {ingredient.unit}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </GlassCard>
        )}

        {/* Actions */}
        <div className="flex gap-4">
          <GradientButton>
            <Link to="/measurement">Scale Recipe</Link>
          </GradientButton>
          <GradientButton className="bg-dark-700 hover:bg-dark-600">
            <Link to="/recommendation">Find Similar</Link>
          </GradientButton>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;
