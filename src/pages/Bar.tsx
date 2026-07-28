import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2 } from 'react-feather';
import GlassCard from '../components/UI/GlassCard';
import GradientButton from '../components/UI/GradientButton';
import SearchBar from '../components/UI/SearchBar';
import { useBar } from '../context/BarContext';
import { Ingredient } from '../types/ingredient';
import ingredientsData from '../data/ingredients.json';

const Bar: React.FC = () => {
  const { inventory, addToInventory, removeFromInventory } = useBar();
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIngredient, setSelectedIngredient] = useState<Ingredient | null>(null);
  const [formData, setFormData] = useState({
    brand: '',
    quantity: 0,
    unit: 'ml',
  });

  const filteredInventory = inventory.filter((item) => {
    const ingredient = ingredientsData.find((i) => i.id === item.ingredientId);
    return ingredient?.name.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const handleAddItem = () => {
    if (!selectedIngredient) return;

    addToInventory({
      ingredientId: selectedIngredient.id,
      brand: formData.brand,
      quantity: formData.quantity,
      unit: formData.unit,
      purchaseDate: new Date().toISOString(),
    });

    setShowAddForm(false);
    setSelectedIngredient(null);
    setFormData({ brand: '', quantity: 0, unit: 'ml' });
  };

  const handleDeleteItem = (id: string) => {
    removeFromInventory(id);
  };

  return (
    <div className="min-h-screen bg-dark-900 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-serif text-white">My Bar</h1>
          <GradientButton onClick={() => setShowAddForm(true)}>
            <Plus size={20} className="mr-2" />
            Add Ingredient
          </GradientButton>
        </div>

        {/* Search */}
        <SearchBar
          placeholder="Search your inventory..."
          onSearch={setSearchQuery}
          className="mb-8"
        />

        {/* Add Form */}
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
              <GlassCard>
                <h2 className="text-2xl font-serif text-white mb-4">Add to Inventory</h2>
                
                {/* Ingredient Selection */}
                <div className="mb-4">
                  <label className="block text-gray-400 mb-2">Ingredient</label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-h-48 overflow-y-auto">
                    {ingredientsData.map((ingredient) => (
                      <button
                        key={ingredient.id}
                        onClick={() => setSelectedIngredient(ingredient as Ingredient)}
                        className={`p-2 rounded-lg text-left text-sm transition-colors ${
                          selectedIngredient?.id === ingredient.id
                            ? 'bg-gold-500 text-white'
                            : 'bg-dark-700 text-gray-300 hover:bg-dark-600'
                        }`}
                      >
                        {ingredient.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Form Fields */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="block text-gray-400 mb-2">Brand</label>
                    <input
                      type="text"
                      value={formData.brand}
                      onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                      className="w-full bg-dark-700 border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-gold-500"
                      placeholder="e.g., Jack Daniel's"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 mb-2">Quantity</label>
                    <input
                      type="number"
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: Number(e.target.value) })}
                      className="w-full bg-dark-700 border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-gold-500"
                      min="0"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 mb-2">Unit</label>
                    <select
                      value={formData.unit}
                      onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                      className="w-full bg-dark-700 border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-gold-500"
                    >
                      <option value="ml">Milliliters (ml)</option>
                      <option value="oz">Ounces (oz)</option>
                      <option value="l">Liters (l)</option>
                      <option value="bottle">Bottles</option>
                    </select>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-4">
                  <GradientButton onClick={handleAddItem}>
                    Add to Bar
                  </GradientButton>
                  <button
                    onClick={() => setShowAddForm(false)}
                    className="px-6 py-3 text-gray-400 hover:text-white transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </GlassCard>
          </motion.div>
        )}

        {/* Inventory List */}
        <div className="space-y-4">
          {filteredInventory.length === 0 ? (
            <GlassCard className="text-center py-12">
              <p className="text-gray-400 text-lg">
                {inventory.length === 0
                  ? 'Your bar is empty. Add some ingredients to get started!'
                  : 'No ingredients match your search.'}
              </p>
            </GlassCard>
          ) : (
            filteredInventory.map((item) => {
              const ingredient = ingredientsData.find((i) => i.id === item.ingredientId);
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <GlassCard>
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-serif text-white">
                          {ingredient?.name || 'Unknown Ingredient'}
                        </h3>
                        <p className="text-gray-400">{item.brand}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-gold-500 font-medium">
                            {item.quantity} {item.unit}
                          </p>
                          <p className="text-sm text-gray-500">
                            Added: {new Date(item.purchaseDate).toLocaleDateString()}
                          </p>
                        </div>
                        <button
                          onClick={() => handleDeleteItem(item.id)}
                          className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default Bar;
