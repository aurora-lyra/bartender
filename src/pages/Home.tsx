import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, BookOpen, ArrowRight, Sun, CloudRain, Moon, Smile, Coffee, Droplet } from 'react-feather';
import GlassCard from '../components/UI/GlassCard';

const Home: React.FC = () => {
  const featureCards = [
    { title: '酒谱库', description: '探索经典配方', icon: '🍸', link: '/recipes' },
    { title: '计量助手', description: '智能换算用量', icon: '⚖️', link: '/measurement' },
    { title: '我的酒柜', description: '管理材料库存', icon: '🥃', link: '/bar' },
    { title: '材料百科', description: '了解烈酒辅料', icon: '📚', link: '/ingredients' },
    { title: '调酒档案', description: '记录调酒历程', icon: '📋', link: '/archives' },
  ];

  const moods = [
    { icon: Sun, label: '清爽', active: true },
    { icon: CloudRain, label: '微醺' },
    { icon: Moon, label: '夜晚' },
    { icon: Smile, label: '开心' },
    { icon: Coffee, label: '提神' },
    { icon: Droplet, label: '经典' },
  ];

  const collectionImages = [
    '🍸', '🥃', '🍷', '🍹',
  ];

  const ingredients = [
    { name: '金酒', icon: '🫒' },
    { name: '威士忌', icon: '🥃' },
    { name: '朗姆酒', icon: '🌴' },
    { name: '伏特加', icon: '🧊' },
    { name: '龙舌兰', icon: '🌵' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } },
  };

  return (
    <div className="min-h-screen relative">
      {/* Warm vignette overlay */}
      <div className="vignette-overlay" />

      {/* Hero Section - Left Text, Right Atmospheric Image */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center min-h-[40vh] md:min-h-[60vh] py-8 md:py-0">
            {/* Left: Text Content */}
            <motion.div
              className="flex-1 z-10 text-center md:text-left md:pr-8"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            >
              <h1 className="font-serif leading-[1.1] mb-4">
                <span className="text-3xl md:text-5xl text-white/90 font-normal block">Find Your</span>
                <span className="text-4xl md:text-6xl italic font-semibold block mt-1 text-warm-gradient">Perfect Cocktail</span>
              </h1>
              <p className="text-amber-500/60 text-sm md:text-base max-w-md mx-auto md:mx-0 mb-6 leading-relaxed">
                探索经典鸡尾酒配方，根据心情和材料，为你推荐完美的调酒方案。
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-3 justify-center md:justify-start">
                <Link
                  to="/recipes"
                  className="btn-dark group min-h-[48px] flex items-center"
                >
                  探索酒谱
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/recommendation"
                  className="btn-outlined min-h-[48px] flex items-center"
                >
                  随机推荐
                </Link>
              </div>

              {/* Page indicators */}
              <div className="flex items-center gap-1.5 mt-8 justify-center md:justify-start">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className={`h-1.5 rounded-full transition-all ${
                      i === 0 ? 'bg-amber-500 w-4' : 'bg-white/15 w-1.5'
                    }`}
                  />
                ))}
              </div>
            </motion.div>

            {/* Right: Atmospheric Tavern Hero Image */}
            <motion.div
              className="flex-1 relative mt-8 md:mt-0"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className="relative w-full max-w-lg mx-auto">
                {/* Main hero card with tavern atmosphere */}
                <div className="aspect-[4/5] md:aspect-[3/4] rounded-2xl overflow-hidden relative">
                  {/* Deep gradient background simulating dim tavern lighting */}
                  <div className="absolute inset-0 bg-gradient-to-br from-wine-500/30 via-dark-800 to-amber-600/20" />

                  {/* Amber glow from top-right like candlelight */}
                  <div className="absolute top-0 right-0 w-3/4 h-1/2 bg-gradient-to-bl from-amber-400/12 via-amber-500/5 to-transparent" />

                  {/* Wine-colored ambient from bottom */}
                  <div className="absolute bottom-0 left-0 w-full h-2/3 bg-gradient-to-t from-wine-600/25 via-dark-900/50 to-transparent" />

                  {/* Central bottle silhouette SVG */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg
                      viewBox="0 0 120 280"
                      className="w-24 md:w-32 h-auto opacity-40 animate-float"
                      fill="none"
                      stroke="rgba(212, 144, 60, 0.5)"
                      strokeWidth="1.2"
                    >
                      {/* Bottle body */}
                      <path d="M45 60 L45 40 C45 25 50 20 55 15 L55 10 L65 10 L65 15 C70 20 75 25 75 40 L75 60 L80 80 L80 240 C80 255 75 260 60 260 C45 260 40 255 40 240 L40 80 Z" />
                      {/* Label area */}
                      <rect x="42" y="130" width="36" height="50" rx="3" opacity="0.3" />
                      {/* Liquid level */}
                      <path d="M42 90 L78 90 L78 240 C78 252 74 256 60 256 C46 256 42 252 42 240 Z" fill="rgba(139, 58, 74, 0.12)" stroke="none" />
                      {/* Cork */}
                      <rect x="52" y="5" width="16" height="10" rx="2" fill="rgba(180, 140, 80, 0.15)" stroke="rgba(180, 140, 80, 0.3)" strokeWidth="0.8" />
                    </svg>
                  </div>

                  {/* Floating cocktail glass on the side */}
                  <div className="absolute bottom-8 right-8 md:bottom-12 md:right-12 animate-float" style={{ animationDelay: '1.5s' }}>
                    <svg
                      viewBox="0 0 80 100"
                      className="w-16 md:w-20 h-auto opacity-30"
                      fill="none"
                      stroke="rgba(212, 184, 122, 0.5)"
                      strokeWidth="1"
                    >
                      {/* Martini glass */}
                      <path d="M10 10 L40 55 L70 10" />
                      <line x1="40" y1="55" x2="40" y2="90" />
                      <line x1="25" y1="90" x2="55" y2="90" />
                      {/* Olive */}
                      <circle cx="40" cy="30" r="5" fill="rgba(100, 150, 80, 0.15)" stroke="rgba(100, 150, 80, 0.3)" />
                      {/* Liquid */}
                      <path d="M18 18 L40 48 L62 18 Z" fill="rgba(212, 144, 60, 0.06)" stroke="none" />
                    </svg>
                  </div>

                  {/* Decorative candle glow spots */}
                  <div className="absolute top-1/4 right-1/4 w-3 h-3 rounded-full bg-amber-400/25 animate-flicker" />
                  <div className="absolute top-1/3 left-1/3 w-2 h-2 rounded-full bg-amber-400/20 animate-flicker" style={{ animationDelay: '1s' }} />

                  {/* Bottom gradient fade */}
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-950/60 via-transparent to-transparent" />
                </div>

                {/* Atmospheric glow effects */}
                <div className="absolute -top-4 -right-4 w-32 h-32 bg-amber-500/8 rounded-full filter blur-[50px]" />
                <div className="absolute -bottom-6 -left-6 w-28 h-28 bg-wine-500/10 rounded-full filter blur-[40px]" />
                <div className="absolute top-1/2 right-0 w-20 h-20 bg-amber-400/6 rounded-full filter blur-[30px] animate-pulse" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Feature Entry Cards - 5 in a row */}
      <motion.section
        className="max-w-7xl mx-auto px-4 md:px-6 py-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
      >
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 md:gap-4">
          {featureCards.map((card) => (
            <motion.div key={card.title} variants={itemVariants}>
              <Link to={card.link} className="block touch-ripple rounded-2xl">
                <div className="feature-icon-card active:bg-white/[0.06] active:border-amber-500/20 transition-colors">
                  <div className="text-2xl md:text-3xl mb-1.5 md:mb-2">{card.icon}</div>
                  <h3 className="text-xs md:text-sm font-sans text-white/90 font-medium">{card.title}</h3>
                  <p className="text-[10px] md:text-xs text-amber-500/40 mt-0.5 hidden md:block">{card.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Mood Selector */}
      <motion.section
        className="max-w-7xl mx-auto px-4 md:px-6 py-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.h2
          className="text-lg md:text-xl font-serif text-white/90 mb-4"
          variants={itemVariants}
        >
          今天的心情
        </motion.h2>
        <div className="flex items-center gap-3 md:gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {moods.map((mood) => {
            const Icon = mood.icon;
            return (
              <motion.div
                key={mood.label}
                className="flex flex-col items-center gap-1.5 flex-shrink-0"
                variants={itemVariants}
                whileTap={{ scale: 0.92 }}
              >
                <div className={`mood-icon touch-ripple ${mood.active ? 'active' : ''}`}>
                  <Icon size={20} />
                </div>
                <span className="text-[10px] text-amber-500/50">{mood.label}</span>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      {/* Today's Inspiration - Featured Cocktail */}
      <motion.section
        className="max-w-7xl mx-auto px-4 md:px-6 py-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.div className="flex items-center justify-between mb-4" variants={itemVariants}>
          <h2 className="text-lg md:text-xl font-serif text-white/90">今日灵感</h2>
          <Link to="/recipes" className="arrow-link text-xs md:text-sm">
            查看全部 <ArrowRight size={14} />
          </Link>
        </motion.div>

        <motion.div variants={itemVariants}>
          <div className="cocktail-feature-card">
            <div className="flex flex-col md:flex-row">
              <div className="flex-1 p-5 md:p-6 relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <span className="tag-pill active">经典</span>
                  <span className="tag-pill">清爽</span>
                  <span className="tag-pill">微醺</span>
                </div>
                <h3 className="font-serif text-xl md:text-2xl italic text-white/95 mb-2">Gin & Tonic</h3>
                <p className="text-amber-500/50 text-xs md:text-sm mb-4 leading-relaxed max-w-md">
                  经典的金汤力，清爽的汤力水与杜松子酒的完美融合，加入一片青柠，是夏日最惬意的选择。
                </p>
                <div className="flex items-center gap-3">
                  <Link to="/recipes/gin-tonic" className="btn-dark text-xs min-h-[44px] flex items-center">
                    来一杯 <ArrowRight size={12} />
                  </Link>
                  <Link to="/recipes/gin-tonic" className="btn-outlined text-xs min-h-[44px] flex items-center">
                    查看详情
                  </Link>
                </div>
              </div>
              <div className="flex-1 relative min-h-[200px] md:min-h-0">
                {/* Atmospheric gradient for the featured card */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/8 via-dark-800 to-wine-500/10" />
                <div className="absolute inset-0 flex items-center justify-center">
                  {/* Decorative glass SVG */}
                  <svg
                    viewBox="0 0 60 80"
                    className="w-16 h-auto opacity-20 animate-float"
                    fill="none"
                    stroke="rgba(212, 144, 60, 0.5)"
                    strokeWidth="1"
                  >
                    <path d="M5 5 L30 40 L55 5" />
                    <line x1="30" y1="40" x2="30" y2="70" />
                    <line x1="18" y1="70" x2="42" y2="70" />
                    <circle cx="30" cy="20" r="4" fill="rgba(139, 58, 74, 0.15)" stroke="rgba(139, 58, 74, 0.3)" />
                  </svg>
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-dark-900/80 via-transparent to-transparent md:bg-gradient-to-l from-transparent to-transparent" />
              </div>
            </div>
          </div>
        </motion.div>
      </motion.section>

      {/* Collection & Records */}
      <motion.section
        className="max-w-7xl mx-auto px-4 md:px-6 py-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.div className="flex items-center justify-between mb-4" variants={itemVariants}>
          <h2 className="text-lg md:text-xl font-serif text-white/90">收藏 & 记录</h2>
          <Link to="/archives" className="arrow-link text-xs md:text-sm">
            查看全部 <ArrowRight size={14} />
          </Link>
        </motion.div>

        <motion.div variants={itemVariants}>
          <GlassCard className="p-4 md:p-5">
            <div className="recipe-image-grid mb-4">
              {collectionImages.map((emoji, i) => (
                <div key={i} className="aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-dark-700/80 to-dark-800/80 flex items-center justify-center border border-amber-500/5">
                  <span className="text-4xl">{emoji}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-4 text-xs text-amber-500/50">
              <div className="flex items-center gap-1.5">
                <Heart size={14} className="text-amber-500" />
                <span>32 款收藏</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Droplet size={14} className="text-amber-500" />
                <span>18 杯记录</span>
              </div>
              <div className="flex items-center gap-1.5">
                <BookOpen size={14} className="text-amber-500" />
                <span>7 条笔记</span>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </motion.section>

      {/* Ingredient Encyclopedia */}
      <motion.section
        className="max-w-7xl mx-auto px-4 md:px-6 py-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.div className="flex items-center justify-between mb-4" variants={itemVariants}>
          <h2 className="text-lg md:text-xl font-serif text-white/90">材料百科</h2>
          <Link to="/ingredients" className="arrow-link text-xs md:text-sm">
            查看全部 <ArrowRight size={14} />
          </Link>
        </motion.div>

        <div className="flex items-center gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {ingredients.map((item) => (
            <motion.div
              key={item.name}
              className="flex flex-col items-center gap-2 flex-shrink-0"
              variants={itemVariants}
            >
              <div className="w-14 h-14 md:w-12 md:h-12 rounded-full bg-dark-700/80 border border-amber-500/10 flex items-center justify-center touch-ripple active:bg-dark-600/80 transition-colors">
                <span className="text-xl">{item.icon}</span>
              </div>
              <span className="text-xs text-amber-500/50">{item.name}</span>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Bottom Slogan */}
      <motion.section
        className="max-w-7xl mx-auto px-4 md:px-6 py-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="slogan-divider" />
        <div className="text-center">
          <div className="flex justify-center mb-4">
            {/* Whiskey glass icon */}
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#d4903c" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="animate-flicker">
              <path d="M8 2h8l-1 10c-.2 2-1.5 3.5-3.5 3.5S9 14 8.8 12L8 2z" />
              <path d="M7 2h10" />
              <path d="M12 15.5V20" />
              <path d="M8 20h8" />
              <path d="M6 20a6 6 0 0 0 12 0" fill="rgba(139, 58, 74, 0.1)" />
            </svg>
          </div>
          <p className="font-serif text-base md:text-lg text-white/60 italic tracking-wider">
            调一杯属于你的故事
          </p>
        </div>
      </motion.section>
    </div>
  );
};

export default Home;
