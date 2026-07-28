import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import GlassCard from '../components/UI/GlassCard';
import GradientButton from '../components/UI/GradientButton';

const Home: React.FC = () => {
  const featureCards = [
    {
      title: 'Cocktail Recipes',
      description: 'Explore our collection of classic cocktails',
      icon: '🍸',
      link: '/recipes',
    },
    {
      title: 'Measurement Assistant',
      description: 'Convert and calculate ingredient amounts',
      icon: '⚖️',
      link: '/measurement',
    },
    {
      title: 'My Bar',
      description: 'Track your ingredients and inventory',
      icon: '🥃',
      link: '/bar',
    },
    {
      title: 'Ingredient Encyclopedia',
      description: 'Learn about spirits and mixers',
      icon: '📚',
      link: '/ingredients',
    },
  ];

  const recommendationCards = [
    {
      title: 'Recommend by Ingredients',
      description: 'Find cocktails you can make with what you have',
      link: '/recommendation',
    },
    {
      title: 'Random Recommendation',
      description: 'Discover something new today',
      link: '/recommendation',
    },
  ];

  return (
    <div className="min-h-screen bg-dark-900">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900/50 to-dark-900 z-10" />
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=1920)',
          }}
        />
        
        <motion.div
          className="relative z-20 text-center px-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-serif text-white mb-4">
            Bartender
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Your personal cocktail companion. Discover, create, and perfect your mixology skills.
          </p>
          <GradientButton size="lg">
            <Link to="/recipes">Explore Recipes</Link>
          </GradientButton>
        </motion.div>
      </section>

      {/* Feature Cards */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-serif text-white mb-8">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featureCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link to={card.link}>
                <GlassCard className="h-full">
                  <div className="text-4xl mb-4">{card.icon}</div>
                  <h3 className="text-xl font-serif text-white mb-2">{card.title}</h3>
                  <p className="text-gray-400">{card.description}</p>
                </GlassCard>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Recommendations */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-serif text-white mb-8">Recommendations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {recommendationCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link to={card.link}>
                <GlassCard>
                  <h3 className="text-xl font-serif text-white mb-2">{card.title}</h3>
                  <p className="text-gray-400">{card.description}</p>
                </GlassCard>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Today's Inspiration */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-serif text-white mb-8">Today's Inspiration</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link to="/recommendation">
            <GlassCard>
              <h3 className="text-xl font-serif text-white mb-2">What's Your Mood?</h3>
              <p className="text-gray-400">
                Tell us how you're feeling and we'll suggest the perfect cocktail
              </p>
            </GlassCard>
          </Link>
          <Link to="/archives">
            <GlassCard>
              <h3 className="text-xl font-serif text-white mb-2">Your Collection</h3>
              <p className="text-gray-400">
                View your saved recipes and cocktail history
              </p>
            </GlassCard>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
