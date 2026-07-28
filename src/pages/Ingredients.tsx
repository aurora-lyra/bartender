import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import GlassCard from '../components/UI/GlassCard';
import SearchBar from '../components/UI/SearchBar';
import { Ingredient } from '../types/ingredient';
import ingredientsData from '../data/ingredients.json';

const Ingredients: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { value: 'all', label: 'All' },
    { value: 'whiskey', label: 'Whiskey' },
    { value: 'vodka', label: 'Vodka' },
    { value: 'rum', label: 'Rum' },
    { value: 'gin', label: 'Gin' },
    { value: 'tequila', label: 'Tequila' },
    { value: 'mixer', label: 'Mixers' },
    { value: 'bitter', label: 'Bitters' },
  ];

  const filteredIngredients = (ingredientsData as Ingredient[]).filter((ingredient) => {
    const matchesSearch =
      ingredient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ingredient.nameEn.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      activeCategory === 'all' || ingredient.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-dark-900 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-serif text-white mb-8">Ingredient Encyclopedia</h1>

        {/* Search and Filters */}
        <div className="mb-8">
          <SearchBar
            placeholder="Search ingredients..."
            onSearch={setSearchQuery}
            className="mb-6"
          />

          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => setActiveCategory(category.value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeCategory === category.value
                    ? 'bg-gold-500 text-white'
                    : 'bg-dark-700 text-gray-300 hover:bg-dark-600'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Ingredients Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredIngredients.map((ingredient, index) => (
            <motion.div
              key={ingredient.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <Link to={`/ingredients/${ingredient.id}`}>
                <GlassCard className="h-full overflow-hidden">
                  <div
                    className="h-48 bg-cover bg-center"
                    style={{ backgroundImage: `url(${ingredient.image})` }}
                  />
                  <div className="p-4">
                    <h3 className="text-lg font-serif text-white mb-1">
                      {ingredient.name}
                    </h3>
                    <p className="text-sm text-gray-400 mb-2">{ingredient.nameEn}</p>
                    <div className="flex flex-wrap gap-2">
                      {ingredient.flavor.slice(0, 3).map((flavor) => (
                        <span
                          key={flavor}
                          className="text-xs bg-dark-700 text-gray-300 px-2 py-1 rounded"
                        >
                          {flavor}
                        </span>
                      ))}
                    </div>
                  </div>
                </GlassCard>
              </Link>
            </motion.div>
          ))}
        </div>

        {filteredIngredients.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No ingredients found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Ingredients;
