import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shuffle, Star, Search, MapPin } from 'react-feather';
import GlassCard from '../components/UI/GlassCard';
import GradientButton from '../components/UI/GradientButton';
import { useBar } from '../context/BarContext';
import { getMoodBasedRecommendation, getKeywordBasedRecommendation, getSceneBasedRecommendation } from '../services/aiService';
import cocktailsData from '../data/cocktails.json';
import { Link } from 'react-router-dom';

const Recommendation: React.FC = () => {
  const { inventory } = useBar();
  const [mood, setMood] = useState('');
  const [selectedKeywords, setSelectedKeywords] = useState<string[]>([]);
  const [scene, setScene] = useState('');
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'mood' | 'keyword' | 'random' | 'ingredient' | 'scene'>('mood');

  const keywords = [
    'refreshing', 'strong', 'sweet', 'sour', 'bitter',
    'fruity', 'creamy', 'spicy', 'herbal', 'smoky'
  ];

  const scenes = [
    'date night', 'house party', 'casual drinks',
    'celebration', 'relaxation', 'summer afternoon'
  ];

  const handleMoodRecommendation = async () => {
    if (!mood.trim()) return;
    setLoading(true);
    try {
      const response = await getMoodBasedRecommendation(mood);
      const parsed = JSON.parse(response);
      setRecommendations(parsed.recommendations);
    } catch (error) {
      console.error('Failed to get recommendation:', error);
      const random = cocktailsData.sort(() => 0.5 - Math.random()).slice(0, 3);
      setRecommendations(random.map((c) => ({ name: c.name, reason: 'Random pick', confidence: 0.5 })));
    }
    setLoading(false);
  };

  const handleKeywordRecommendation = async () => {
    if (selectedKeywords.length === 0) return;
    setLoading(true);
    try {
      const response = await getKeywordBasedRecommendation(selectedKeywords);
      const parsed = JSON.parse(response);
      setRecommendations(parsed.recommendations);
    } catch (error) {
      console.error('Failed to get recommendation:', error);
      const random = cocktailsData.sort(() => 0.5 - Math.random()).slice(0, 3);
      setRecommendations(random.map((c) => ({ name: c.name, reason: 'Random pick', confidence: 0.5 })));
    }
    setLoading(false);
  };

  const handleSceneRecommendation = async () => {
    if (!scene) return;
    setLoading(true);
    try {
      const response = await getSceneBasedRecommendation(scene);
      const parsed = JSON.parse(response);
      setRecommendations(parsed.recommendations);
    } catch (error) {
      console.error('Failed to get recommendation:', error);
      const random = cocktailsData.sort(() => 0.5 - Math.random()).slice(0, 3);
      setRecommendations(random.map((c) => ({ name: c.name, reason: 'Random pick', confidence: 0.5 })));
    }
    setLoading(false);
  };

  const handleRandomRecommendation = () => {
    const random = cocktailsData.sort(() => 0.5 - Math.random()).slice(0, 3);
    setRecommendations(random.map((c) => ({ name: c.name, reason: 'Random pick', confidence: 0.5 })));
  };

  const handleIngredientRecommendation = () => {
    const inventoryIngredients = inventory.map((item) => item.ingredientId);
    const possible = cocktailsData.filter((cocktail) =>
      cocktail.ingredients.every((i) => inventoryIngredients.includes(i.id))
    );
    const recommended = possible.length > 0
      ? possible.slice(0, 3)
      : cocktailsData.sort(() => 0.5 - Math.random()).slice(0, 3);
    setRecommendations(
      recommended.map((c) => ({
        name: c.name,
        reason: possible.length > 0 ? 'You have all ingredients!' : 'Missing some ingredients',
        confidence: possible.length > 0 ? 0.9 : 0.3,
      }))
    );
  };

  const toggleKeyword = (keyword: string) => {
    setSelectedKeywords((prev) =>
      prev.includes(keyword) ? prev.filter((k) => k !== keyword) : [...prev, keyword]
    );
  };

  const tabs = [
    { id: 'mood', label: 'Mood', icon: Star },
    { id: 'keyword', label: 'Keywords', icon: Search },
    { id: 'random', label: 'Random', icon: Shuffle },
    { id: 'ingredient', label: 'My Bar', icon: MapPin },
    { id: 'scene', label: 'Scene', icon: MapPin },
  ];

  return (
    <div className="min-h-screen bg-dark-900 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-serif text-white mb-8">Today's Recommendation</h1>

        {/* Tabs */}
        <div className="flex flex-wrap gap-3 mb-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-gold-500 text-white'
                    : 'bg-dark-700 text-gray-300 hover:bg-dark-600'
                }`}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <GlassCard className="mb-8">
          {activeTab === 'mood' && (
            <div>
              <h2 className="text-2xl font-serif text-white mb-4">How are you feeling?</h2>
              <input
                type="text"
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                className="w-full bg-dark-700 border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-gold-500 mb-4"
                placeholder="e.g., relaxed, energetic, romantic..."
              />
              <GradientButton onClick={handleMoodRecommendation} disabled={loading}>
                {loading ? 'Thinking...' : 'Get Recommendation'}
              </GradientButton>
            </div>
          )}

          {activeTab === 'keyword' && (
            <div>
              <h2 className="text-2xl font-serif text-white mb-4">Select Flavor Profiles</h2>
              <div className="flex flex-wrap gap-3 mb-4">
                {keywords.map((keyword) => (
                  <button
                    key={keyword}
                    onClick={() => toggleKeyword(keyword)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      selectedKeywords.includes(keyword)
                        ? 'bg-gold-500 text-white'
                        : 'bg-dark-700 text-gray-300 hover:bg-dark-600'
                    }`}
                  >
                    {keyword}
                  </button>
                ))}
              </div>
              <GradientButton onClick={handleKeywordRecommendation} disabled={loading}>
                {loading ? 'Thinking...' : 'Get Recommendation'}
              </GradientButton>
            </div>
          )}

          {activeTab === 'random' && (
            <div className="text-center">
              <h2 className="text-2xl font-serif text-white mb-4">Feeling Lucky?</h2>
              <p className="text-gray-400 mb-6">Let us pick a random cocktail for you</p>
              <GradientButton onClick={handleRandomRecommendation}>
                <Shuffle size={20} className="mr-2" />
                Random Pick
              </GradientButton>
            </div>
          )}

          {activeTab === 'ingredient' && (
            <div>
              <h2 className="text-2xl font-serif text-white mb-4">Based on Your Bar</h2>
              <p className="text-gray-400 mb-4">
                {inventory.length === 0
                  ? 'Your bar is empty. Add some ingredients first!'
                  : `You have ${inventory.length} ingredients in your bar.`}
              </p>
              <GradientButton onClick={handleIngredientRecommendation} disabled={inventory.length === 0}>
                Find Cocktails I Can Make
              </GradientButton>
            </div>
          )}

          {activeTab === 'scene' && (
            <div>
              <h2 className="text-2xl font-serif text-white mb-4">What's the Occasion?</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
                {scenes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setScene(s)}
                    className={`p-3 rounded-lg text-left transition-colors ${
                      scene === s
                        ? 'bg-gold-500 text-white'
                        : 'bg-dark-700 text-gray-300 hover:bg-dark-600'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <GradientButton onClick={handleSceneRecommendation} disabled={!scene}>
                {loading ? 'Thinking...' : 'Get Recommendation'}
              </GradientButton>
            </div>
          )}
        </GlassCard>

        {/* Recommendations */}
        {recommendations.length > 0 && (
          <div>
            <h2 className="text-2xl font-serif text-white mb-4">Recommendations</h2>
            <div className="space-y-4">
              {recommendations.map((rec, index) => {
                const cocktail = cocktailsData.find((c) => c.name === rec.name);
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <GlassCard>
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-lg font-serif text-white">{rec.name}</h3>
                          <p className="text-gray-400">{rec.reason}</p>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <p className="text-gold-500 font-medium">
                              {Math.round(rec.confidence * 100)}% match
                            </p>
                          </div>
                          {cocktail && (
                            <Link
                              to={`/recipes/${cocktail.id}`}
                              className="px-4 py-2 bg-dark-700 text-white rounded-lg hover:bg-dark-600 transition-colors"
                            >
                              View Recipe
                            </Link>
                          )}
                        </div>
                      </div>
                    </GlassCard>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Recommendation;
