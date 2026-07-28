import React, { useState } from 'react';
import { motion } from 'framer-motion';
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
    <div className="min-h-screen bg-dark-900 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-serif text-white mb-8">Measurement Assistant</h1>

        {/* Cocktail Selection */}
        <GlassCard className="mb-8">
          <h2 className="text-2xl font-serif text-white mb-4">Select a Cocktail</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {cocktails.map((cocktail) => (
              <button
                key={cocktail.id}
                onClick={() => handleCocktailSelect(cocktail)}
                className={`p-3 rounded-lg text-left transition-colors ${
                  selectedCocktail?.id === cocktail.id
                    ? 'bg-gold-500 text-white'
                    : 'bg-dark-700 text-gray-300 hover:bg-dark-600'
                }`}
              >
                <p className="font-medium">{cocktail.name}</p>
                <p className="text-sm opacity-75">{cocktail.nameEn}</p>
              </button>
            ))}
          </div>
        </GlassCard>

        {/* Amount Input */}
        {selectedCocktail && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <GlassCard className="mb-8">
              <h2 className="text-2xl font-serif text-white mb-4">Set Base Amount</h2>
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <label className="block text-gray-400 mb-2">Amount</label>
                  <input
                    type="number"
                    value={baseAmount}
                    onChange={(e) => handleAmountChange(Number(e.target.value))}
                    className="w-full bg-dark-700 border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-gold-500"
                    min="1"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-gray-400 mb-2">Unit</label>
                  <select
                    value={baseUnit}
                    onChange={(e) => handleUnitChange(e.target.value)}
                    className="w-full bg-dark-700 border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-gold-500"
                  >
                    <option value="ml">Milliliters (ml)</option>
                    <option value="oz">Ounces (oz)</option>
                    <option value="cl">Centiliters (cl)</option>
                    <option value="cup">Cups</option>
                  </select>
                </div>
              </div>
            </GlassCard>

            {/* Scaled Ingredients */}
            <GlassCard>
              <h2 className="text-2xl font-serif text-white mb-4">Scaled Ingredients</h2>
              <div className="space-y-4">
                {scaledIngredients.map((ingredient, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between py-3 border-b border-white/5 last:border-0"
                  >
                    <div>
                      <p className="text-white">{ingredient.name}</p>
                      <p className="text-sm text-gray-400">
                        {getHouseholdEquivalent(
                          ingredient.unit === 'ml'
                            ? ingredient.amount
                            : convertUnit(ingredient.amount, ingredient.unit, 'ml')
                        )}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-gold-500 font-medium">
                        {ingredient.amount} {ingredient.unit}
                      </p>
                      {ingredient.optional && (
                        <p className="text-xs text-gray-500">Optional</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-white/10">
                <p className="text-gray-400 text-sm">
                  Tip: If you don't have a {baseUnit} measuring tool, use the household
                  equivalents shown above.
                </p>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Measurement;
