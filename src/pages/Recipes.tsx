import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import GlassCard from '../components/UI/GlassCard';
import SearchBar from '../components/UI/SearchBar';
import { Cocktail } from '../types/cocktail';
import cocktailsData from '../data/cocktails.json';

const Recipes: React.FC = () => {
  const [cocktails, setCocktails] = useState<Cocktail[]>([]);
  const [filteredCocktails, setFilteredCocktails] = useState<Cocktail[]>([]);
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setCocktails(cocktailsData as Cocktail[]);
    setFilteredCocktails(cocktailsData as Cocktail[]);
  }, []);

  const filterOptions = [
    { value: 'all', label: 'All' },
    { value: 'whiskey', label: 'Whiskey' },
    { value: 'vodka', label: 'Vodka' },
    { value: 'rum', label: 'Rum' },
    { value: 'gin', label: 'Gin' },
    { value: 'tequila', label: 'Tequila' },
  ];

  const handleFilterChange = (filter: string) => {
    setActiveFilter(filter);
    applyFilters(filter, searchQuery);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    applyFilters(activeFilter, query);
  };

  const applyFilters = (filter: string, query: string) => {
    let result = cocktails;

    if (filter !== 'all') {
      result = result.filter((cocktail) =>
        cocktail.baseSpirit.toLowerCase() === filter.toLowerCase()
      );
    }

    if (query) {
      result = result.filter(
        (cocktail) =>
          cocktail.name.toLowerCase().includes(query.toLowerCase()) ||
          cocktail.nameEn.toLowerCase().includes(query.toLowerCase()) ||
          cocktail.tags.some((tag) => tag.toLowerCase().includes(query.toLowerCase()))
      );
    }

    setFilteredCocktails(result);
  };

  return (
    <div className="min-h-screen bg-dark-900 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-serif text-white mb-8">Cocktail Recipes</h1>

        {/* Search and Filters */}
        <div className="mb-8">
          <SearchBar
            placeholder="Search cocktails..."
            onSearch={handleSearch}
            className="mb-6"
          />

          <div className="flex flex-wrap gap-3">
            {filterOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => handleFilterChange(option.value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeFilter === option.value
                    ? 'bg-gold-500 text-white'
                    : 'bg-dark-700 text-gray-300 hover:bg-dark-600'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Cocktail Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCocktails.map((cocktail, index) => (
            <motion.div
              key={cocktail.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <Link to={`/recipes/${cocktail.id}`}>
                <GlassCard className="h-full overflow-hidden">
                  <div
                    className="h-48 bg-cover bg-center"
                    style={{ backgroundImage: `url(${cocktail.image})` }}
                  />
                  <div className="p-4">
                    <h3 className="text-lg font-serif text-white mb-1">
                      {cocktail.name}
                    </h3>
                    <p className="text-sm text-gray-400 mb-2">{cocktail.nameEn}</p>
                    <div className="flex flex-wrap gap-2">
                      <span className="text-xs bg-dark-700 text-gray-300 px-2 py-1 rounded">
                        {cocktail.baseSpirit}
                      </span>
                      <span className="text-xs bg-dark-700 text-gray-300 px-2 py-1 rounded">
                        {cocktail.difficulty}
                      </span>
                    </div>
                  </div>
                </GlassCard>
              </Link>
            </motion.div>
          ))}
        </div>

        {filteredCocktails.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No cocktails found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Recipes;
