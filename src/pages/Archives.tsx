import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Calendar } from 'react-feather';
import GlassCard from '../components/UI/GlassCard';
import GradientButton from '../components/UI/GradientButton';
import RatingStars from '../components/UI/RatingStars';
import { useArchive } from '../context/ArchiveContext';
import { Cocktail } from '../types/cocktail';
import cocktailsData from '../data/cocktails.json';

// framer-motion v11 AnimatePresence type workaround
const AnimatePresenceWrapper = AnimatePresence as React.FC<{ children: React.ReactNode }>;

const Archives: React.FC = () => {
  const { records, addRecord, removeRecord } = useArchive();
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedCocktail, setSelectedCocktail] = useState<Cocktail | null>(null);
  const [rating, setRating] = useState(0);
  const [notes, setNotes] = useState('');

  const handleAddRecord = () => {
    if (!selectedCocktail) return;

    addRecord({
      cocktailId: selectedCocktail.id,
      rating,
      notes,
      date: new Date().toISOString(),
      ingredients: selectedCocktail.ingredients.map((i) => ({
        id: i.id,
        amount: i.amount,
        unit: i.unit,
      })),
    });

    setShowAddForm(false);
    setSelectedCocktail(null);
    setRating(0);
    setNotes('');
  };

  const sortedRecords = [...records].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="min-h-screen bg-dark-900 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-serif text-white">Cocktail Archives</h1>
          <GradientButton onClick={() => setShowAddForm(true)}>
            <Plus size={20} className="mr-2" />
            Add Record
          </GradientButton>
        </div>

        {/* Add Form */}
        <AnimatePresenceWrapper>
          {showAddForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-8"
            >
              <GlassCard>
                <h2 className="text-2xl font-serif text-white mb-4">Record a Cocktail</h2>
                
                {/* Cocktail Selection */}
                <div className="mb-4">
                  <label className="block text-gray-400 mb-2">Select Cocktail</label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-h-48 overflow-y-auto">
                    {(cocktailsData as Cocktail[]).map((cocktail) => (
                      <button
                        key={cocktail.id}
                        onClick={() => setSelectedCocktail(cocktail)}
                        className={`p-2 rounded-lg text-left text-sm transition-colors ${
                          selectedCocktail?.id === cocktail.id
                            ? 'bg-gold-500 text-white'
                            : 'bg-dark-700 text-gray-300 hover:bg-dark-600'
                        }`}
                      >
                        {cocktail.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Rating */}
                <div className="mb-4">
                  <label className="block text-gray-400 mb-2">Rating</label>
                  <RatingStars
                    rating={rating}
                    onRatingChange={setRating}
                    size={32}
                  />
                </div>

                {/* Notes */}
                <div className="mb-4">
                  <label className="block text-gray-400 mb-2">Notes</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-dark-700 border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-gold-500 h-24 resize-none"
                    placeholder="How was it? Any adjustments?"
                  />
                </div>

                {/* Actions */}
                <div className="flex gap-4">
                  <GradientButton onClick={handleAddRecord}>
                    Save Record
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
        </AnimatePresenceWrapper>

        {/* Records List */}
        <div className="space-y-4">
          {sortedRecords.length === 0 ? (
            <GlassCard className="text-center py-12">
              <p className="text-gray-400 text-lg">
                No records yet. Start mixing and record your creations!
              </p>
            </GlassCard>
          ) : (
            sortedRecords.map((record) => {
              const cocktail = (cocktailsData as Cocktail[]).find((c) => c.id === record.cocktailId);
              return (
                <motion.div
                  key={record.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <GlassCard>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div
                          className="w-16 h-16 bg-cover bg-center rounded-lg flex-shrink-0"
                          style={{ backgroundImage: `url(${cocktail?.image})` }}
                        />
                        <div>
                          <h3 className="text-lg font-serif text-white">
                            {cocktail?.name || 'Unknown Cocktail'}
                          </h3>
                          <p className="text-sm text-gray-400 mb-2">{cocktail?.nameEn}</p>
                          <RatingStars rating={record.rating} readonly size={16} />
                          {record.notes && (
                            <p className="text-gray-300 mt-2">{record.notes}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="flex items-center gap-1 text-gray-400">
                            <Calendar size={14} />
                            <span className="text-sm">
                              {new Date(record.date).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => removeRecord(record.id)}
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

export default Archives;
