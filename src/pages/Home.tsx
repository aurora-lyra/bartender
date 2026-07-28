import React, { useEffect, useState } from 'react';
import { Cocktail } from '../types/cocktail';
import cocktailsData from '../data/cocktails.json';

const Home: React.FC = () => {
  const [cocktails, setCocktails] = useState<Cocktail[]>([]);

  useEffect(() => {
    setCocktails(cocktailsData as Cocktail[]);
  }, []);

  return (
    <div className="min-h-screen bg-dark-900 p-8">
      <h1 className="text-4xl font-serif text-white mb-8">Bartender</h1>
      <p className="text-gray-300 mb-4">Loaded {cocktails.length} cocktails</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cocktails.slice(0, 4).map((cocktail) => (
          <div key={cocktail.id} className="glass-card p-4">
            <h3 className="text-white font-serif">{cocktail.name}</h3>
            <p className="text-gray-400 text-sm">{cocktail.nameEn}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
