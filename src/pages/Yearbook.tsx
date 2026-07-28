import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Calendar, TrendingUp, Award, BarChart2 } from 'react-feather';
import GlassCard from '../components/UI/GlassCard';
import { useArchive } from '../context/ArchiveContext';
import cocktailsData from '../data/cocktails.json';

const Yearbook: React.FC = () => {
  const { records } = useArchive();

  const currentYear = new Date().getFullYear();
  const yearRecords = records.filter(
    (r) => new Date(r.date).getFullYear() === currentYear
  );

  const stats = useMemo(() => {
    if (yearRecords.length === 0) {
      return {
        totalCocktails: 0,
        uniqueCocktails: 0,
        favoriteCocktail: null,
        averageRating: 0,
        monthlyData: [],
        topCocktails: [],
        tastePreferences: {},
      };
    }

    // Total cocktails
    const totalCocktails = yearRecords.length;

    // Unique cocktails
    const uniqueCocktails = new Set(yearRecords.map((r) => r.cocktailId)).size;

    // Favorite cocktail
    const cocktailCounts: Record<string, number> = {};
    yearRecords.forEach((r) => {
      cocktailCounts[r.cocktailId] = (cocktailCounts[r.cocktailId] || 0) + 1;
    });
    const favoriteCocktailId = Object.entries(cocktailCounts).sort(
      ([, a], [, b]) => b - a
    )[0]?.[0];
    const favoriteCocktail = cocktailsData.find((c) => c.id === favoriteCocktailId);

    // Average rating
    const averageRating =
      yearRecords.reduce((sum, r) => sum + r.rating, 0) / yearRecords.length;

    // Monthly data
    const monthlyData: { month: string; count: number }[] = [];
    for (let i = 0; i < 12; i++) {
      const month = new Date(currentYear, i).toLocaleString('default', { month: 'short' });
      const count = yearRecords.filter(
        (r) => new Date(r.date).getMonth() === i
      ).length;
      monthlyData.push({ month, count });
    }

    // Top cocktails
    const topCocktails = Object.entries(cocktailCounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([id, count]) => {
        const cocktail = cocktailsData.find((c) => c.id === id);
        return { name: cocktail?.name || 'Unknown', count };
      });

    // Taste preferences
    const tasteCounts: Record<string, number> = {};
    yearRecords.forEach((r) => {
      const cocktail = cocktailsData.find((c) => c.id === r.cocktailId);
      cocktail?.taste.forEach((t) => {
        tasteCounts[t] = (tasteCounts[t] || 0) + 1;
      });
    });

    return {
      totalCocktails,
      uniqueCocktails,
      favoriteCocktail,
      averageRating,
      monthlyData,
      topCocktails,
      tastePreferences: tasteCounts,
    };
  }, [yearRecords]);

  const achievements = [
    {
      id: 'first',
      name: 'First Sip',
      description: 'Made your first cocktail',
      unlocked: stats.totalCocktails >= 1,
    },
    {
      id: 'ten',
      name: 'Getting Started',
      description: 'Made 10 cocktails',
      unlocked: stats.totalCocktails >= 10,
    },
    {
      id: 'fifty',
      name: 'Mixologist',
      description: 'Made 50 cocktails',
      unlocked: stats.totalCocktails >= 50,
    },
    {
      id: 'variety',
      name: 'Explorer',
      description: 'Tried 10 different cocktails',
      unlocked: stats.uniqueCocktails >= 10,
    },
    {
      id: 'rated',
      name: 'Critic',
      description: 'Rated 20 cocktails',
      unlocked: yearRecords.filter((r) => r.rating > 0).length >= 20,
    },
  ];

  return (
    <div className="min-h-screen bg-dark-900 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-serif text-white mb-2">
          {currentYear} Cocktail Yearbook
        </h1>
        <p className="text-gray-400 mb-8">Your year in mixology</p>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <GlassCard className="text-center">
            <BarChart2 className="mx-auto mb-2 text-gold-500" size={24} />
            <p className="text-3xl font-bold text-white">{stats.totalCocktails}</p>
            <p className="text-sm text-gray-400">Total Cocktails</p>
          </GlassCard>
          <GlassCard className="text-center">
            <TrendingUp className="mx-auto mb-2 text-gold-500" size={24} />
            <p className="text-3xl font-bold text-white">{stats.uniqueCocktails}</p>
            <p className="text-sm text-gray-400">Unique Recipes</p>
          </GlassCard>
          <GlassCard className="text-center">
            <Award className="mx-auto mb-2 text-gold-500" size={24} />
            <p className="text-3xl font-bold text-white">
              {stats.averageRating.toFixed(1)}
            </p>
            <p className="text-sm text-gray-400">Avg Rating</p>
          </GlassCard>
          <GlassCard className="text-center">
            <Calendar className="mx-auto mb-2 text-gold-500" size={24} />
            <p className="text-lg font-bold text-white">
              {stats.favoriteCocktail?.name || '-'}
            </p>
            <p className="text-sm text-gray-400">Favorite</p>
          </GlassCard>
        </div>

        {/* Monthly Timeline */}
        <GlassCard className="mb-8">
          <h2 className="text-2xl font-serif text-white mb-4">Monthly Activity</h2>
          <div className="h-48 flex items-end justify-between gap-2">
            {stats.monthlyData.map((data) => (
              <div key={data.month} className="flex-1 flex flex-col items-center">
                <div
                  className="w-full bg-gold-500 rounded-t-lg transition-all duration-500"
                  style={{
                    height: `${Math.max(
                      (data.count / Math.max(...stats.monthlyData.map((d) => d.count))) * 100,
                      4
                    )}%`,
                  }}
                />
                <p className="text-xs text-gray-400 mt-2">{data.month}</p>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Top Cocktails */}
        {stats.topCocktails.length > 0 && (
          <GlassCard className="mb-8">
            <h2 className="text-2xl font-serif text-white mb-4">Top Cocktails</h2>
            <div className="space-y-3">
              {stats.topCocktails.map((cocktail, index) => (
                <div
                  key={cocktail.name}
                  className="flex items-center justify-between py-2 border-b border-white/5 last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-gold-500 font-bold">{index + 1}</span>
                    <span className="text-white">{cocktail.name}</span>
                  </div>
                  <span className="text-gray-400">{cocktail.count} times</span>
                </div>
              ))}
            </div>
          </GlassCard>
        )}

        {/* Taste Preferences */}
        {Object.keys(stats.tastePreferences).length > 0 && (
          <GlassCard className="mb-8">
            <h2 className="text-2xl font-serif text-white mb-4">Taste Preferences</h2>
            <div className="flex flex-wrap gap-3">
              {Object.entries(stats.tastePreferences)
                .sort(([, a], [, b]) => b - a)
                .map(([taste, count]) => (
                  <div
                    key={taste}
                    className="px-4 py-2 bg-dark-700 rounded-lg"
                  >
                    <span className="text-white capitalize">{taste}</span>
                    <span className="text-gold-500 ml-2">{count}</span>
                  </div>
                ))}
            </div>
          </GlassCard>
        )}

        {/* Achievements */}
        <GlassCard>
          <h2 className="text-2xl font-serif text-white mb-4">Achievements</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className={`p-4 rounded-lg border ${
                  achievement.unlocked
                    ? 'border-gold-500 bg-gold-500/10'
                    : 'border-white/10 bg-dark-700 opacity-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      achievement.unlocked ? 'bg-gold-500' : 'bg-dark-600'
                    }`}
                  >
                    <Award size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-white font-medium">{achievement.name}</p>
                    <p className="text-sm text-gray-400">{achievement.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default Yearbook;
