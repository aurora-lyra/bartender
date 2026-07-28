import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Droplet, Package, BookOpen } from 'react-feather';
import GlassCard from '../components/UI/GlassCard';
import { Ingredient } from '../types/ingredient';
import ingredientsData from '../data/ingredients.json';
import cocktailsData from '../data/cocktails.json';
import { Cocktail } from '../types/cocktail';

const IngredientDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [ingredient, setIngredient] = useState<Ingredient | null>(null);

  useEffect(() => {
    const found = (ingredientsData as Ingredient[]).find((i) => i.id === id);
    setIngredient(found || null);
  }, [id]);

  if (!ingredient) {
    return (
      <div className="min-h-screen bg-dark-900 p-8">
        <div className="max-w-4xl mx-auto">
          <p className="text-white text-xl">Ingredient not found</p>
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
    <div className="min-h-screen bg-dark-900 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link
          to="/ingredients"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Ingredients
        </Link>

        {/* Hero Image */}
        <motion.div
          className="relative h-[40vh] rounded-2xl overflow-hidden mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${ingredient.image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <h1 className="text-4xl md:text-5xl font-serif text-white mb-2">
              {ingredient.name}
            </h1>
            <p className="text-xl text-gray-300">{ingredient.nameEn}</p>
          </div>
        </motion.div>

        {/* Quick Info */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <GlassCard className="text-center">
            <Droplet className="mx-auto mb-2 text-gold-500" size={24} />
            <p className="text-sm text-gray-400">Category</p>
            <p className="text-white font-medium capitalize">{ingredient.category}</p>
          </GlassCard>
          <GlassCard className="text-center">
            <Package className="mx-auto mb-2 text-gold-500" size={24} />
            <p className="text-sm text-gray-400">Storage</p>
            <p className="text-white font-medium text-sm">{ingredient.storageTips}</p>
          </GlassCard>
          <GlassCard className="text-center">
            <BookOpen className="mx-auto mb-2 text-gold-500" size={24} />
            <p className="text-sm text-gray-400">Used In</p>
            <p className="text-white font-medium">{ingredient.cocktails.length} cocktails</p>
          </GlassCard>
        </div>

        {/* Description */}
        <GlassCard className="mb-8">
          <h2 className="text-2xl font-serif text-white mb-4">About</h2>
          <p className="text-gray-300">{ingredient.description}</p>
        </GlassCard>

        {/* Flavor Profile */}
        <GlassCard className="mb-8">
          <h2 className="text-2xl font-serif text-white mb-4">Flavor Profile</h2>
          <div className="flex flex-wrap gap-3">
            {ingredient.flavor.map((flavor) => (
              <span
                key={flavor}
                className="px-4 py-2 bg-dark-700 text-gold-500 rounded-lg capitalize"
              >
                {flavor}
              </span>
            ))}
          </div>
        </GlassCard>

        {/* Pairs With */}
        {pairedIngredients.length > 0 && (
          <GlassCard className="mb-8">
            <h2 className="text-2xl font-serif text-white mb-4">Pairs Well With</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {pairedIngredients.map((paired) => (
                <Link
                  key={paired.id}
                  to={`/ingredients/${paired.id}`}
                  className="flex items-center gap-3 p-3 bg-dark-700 rounded-lg hover:bg-dark-600 transition-colors"
                >
                  <div
                    className="w-12 h-12 bg-cover bg-center rounded-lg"
                    style={{ backgroundImage: `url(${paired.image})` }}
                  />
                  <div>
                    <p className="text-white font-medium">{paired.name}</p>
                    <p className="text-sm text-gray-400">{paired.nameEn}</p>
                  </div>
                </Link>
              ))}
            </div>
          </GlassCard>
        )}

        {/* Related Cocktails */}
        {relatedCocktails.length > 0 && (
          <GlassCard className="mb-8">
            <h2 className="text-2xl font-serif text-white mb-4">Classic Cocktails</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {relatedCocktails.map((cocktail) => (
                <Link
                  key={cocktail.id}
                  to={`/recipes/${cocktail.id}`}
                  className="flex items-center gap-4 p-4 bg-dark-700 rounded-lg hover:bg-dark-600 transition-colors"
                >
                  <div
                    className="w-16 h-16 bg-cover bg-center rounded-lg"
                    style={{ backgroundImage: `url(${cocktail.image})` }}
                  />
                  <div>
                    <p className="text-white font-serif">{cocktail.name}</p>
                    <p className="text-sm text-gray-400">{cocktail.nameEn}</p>
                  </div>
                </Link>
              ))}
            </div>
          </GlassCard>
        )}

        {/* Substitutes */}
        {ingredient.substitutes.length > 0 && (
          <GlassCard>
            <h2 className="text-2xl font-serif text-white mb-4">Substitutes</h2>
            <ul className="space-y-2">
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
        )}
      </div>
    </div>
  );
};

export default IngredientDetail;
