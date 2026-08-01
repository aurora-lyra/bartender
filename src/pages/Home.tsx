import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, BookOpen, ArrowRight, Sun, CloudRain, Moon, Smile, Coffee, Droplet } from 'react-feather';
import GlassCard from '../components/UI/GlassCard';
import SafeImage from '../components/UI/SafeImage';
import { useArchive } from '../context/ArchiveContext';

const Home: React.FC = () => {
  const { records } = useArchive();
  const recordCount = records.length;
  const triedCount = new Set(records.map((r) => r.cocktailId)).size;
  const notesCount = records.filter((r) => r.notes && r.notes.trim()).length;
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
      {/* Hero Section - Left Text, Right Image */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center min-h-[50vh] md:min-h-[60vh] py-12 md:py-0">
            {/* Left: Text Content */}
            <motion.div
              className="flex-1 z-10 text-center md:text-left md:pr-8"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            >
              <h1 className="font-serif leading-[1.1] mb-4">
                <span className="text-3xl md:text-5xl text-white/90 font-normal block">Find Your</span>
                <span className="text-4xl md:text-6xl text-gold-400 italic font-semibold block mt-1">Perfect Cocktail</span>
              </h1>
              <p className="text-gray-400 text-sm md:text-base max-w-md mx-auto md:mx-0 mb-6 leading-relaxed">
                探索经典鸡尾酒配方，根据心情和材料，为你推荐完美的调酒方案。
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-3 justify-center md:justify-start">
                <Link
                  to="/recipes"
                  className="btn-dark group"
                >
                  探索酒谱
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/recommendation"
                  className="btn-outlined"
                >
                  随机推荐
                </Link>
              </div>

              {/* Page indicators */}
              <div className="flex items-center gap-1.5 mt-8 justify-center md:justify-start">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div
                    key={`indicator-${i}`}
                    className={`w-1.5 h-1.5 rounded-full transition-all ${
                      i === 0 ? 'bg-gold-500 w-4' : 'bg-white/20'
                    }`}
                  />
                ))}
              </div>
            </motion.div>

            {/* Right: Atmospheric Bar Image */}
            <motion.div
              className="flex-1 relative mt-8 md:mt-0"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className="relative w-full max-w-lg mx-auto">
                <div className="aspect-[4/5] md:aspect-[3/4] rounded-2xl overflow-hidden relative">
                  <SafeImage
                    src="https://images.pexels.com/photos/27419149/pexels-photo-27419149.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Atmospheric cocktail bar"
                    className="w-full h-full object-cover"
                    fallback="🍸"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 via-dark-950/20 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-r from-dark-950/40 via-transparent to-transparent" />
                </div>
                {/* Floating decorative elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent-primary/10 rounded-full filter blur-[40px]" />
                <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-accent-secondary/10 rounded-full filter blur-[30px]" />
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
              <Link to={card.link}>
                <div className="feature-icon-card">
                  <div className="text-2xl md:text-3xl mb-2">{card.icon}</div>
                  <h3 className="text-xs md:text-sm font-sans text-white/90 font-medium">{card.title}</h3>
                  <p className="text-[10px] md:text-xs text-gray-500 mt-0.5 hidden md:block">{card.description}</p>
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
        <div className="flex items-center gap-3 md:gap-4 overflow-x-auto pb-2">
          {moods.map((mood, index) => {
            const Icon = mood.icon;
            return (
              <motion.div
                key={mood.label}
                className="flex flex-col items-center gap-1.5 flex-shrink-0"
                variants={itemVariants}
              >
                <div className={`mood-icon ${mood.active ? 'active' : ''}`}>
                  <Icon size={20} />
                </div>
                <span className="text-[10px] text-gray-400">{mood.label}</span>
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
                <p className="text-gray-400 text-xs md:text-sm mb-4 leading-relaxed max-w-md">
                  经典的金汤力，清爽的汤力水与杜松子酒的完美融合，加入一片青柠，是夏日最惬意的选择。
                </p>
                <div className="flex items-center gap-3">
                  <Link to="/recipes/gin-tonic" className="btn-dark text-xs">
                    来一杯 <ArrowRight size={12} />
                  </Link>
                  <Link to="/recipes/gin-tonic" className="btn-outlined text-xs">
                    查看详情
                  </Link>
                </div>
              </div>
              <div className="flex-1 relative min-h-[200px] md:min-h-0 bg-gradient-to-br from-gold-500/10 via-dark-800 to-accent-purple/10">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-6xl opacity-50">🍋</span>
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
                <div key={i} className="aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-dark-700 to-dark-800 flex items-center justify-center">
                  <span className="text-4xl">{emoji}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-4 text-xs text-gray-400">
              <div className="flex items-center gap-1.5">
                <Heart size={14} className="text-gold-500" />
                <span>{triedCount} 款已尝</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Droplet size={14} className="text-gold-500" />
                <span>{recordCount} 杯记录</span>
              </div>
              <div className="flex items-center gap-1.5">
                <BookOpen size={14} className="text-gold-500" />
                <span>{notesCount} 条笔记</span>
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

        <div className="flex items-center gap-4 overflow-x-auto pb-2">
          {ingredients.map((item, i) => (
            <motion.div
              key={item.name}
              className="flex flex-col items-center gap-2 flex-shrink-0"
              variants={itemVariants}
            >
              <div className="w-12 h-12 rounded-full bg-dark-700 border border-white/10 flex items-center justify-center">
                <span className="text-xl">{item.icon}</span>
              </div>
              <span className="text-xs text-gray-400">{item.name}</span>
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
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#c9a96e" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 22h8M12 11v11M12 11c-3 0-4-3-4-6s2-4 4-4 4 1 4 4-1 6-4 6z" />
              <path d="M12 5c1-2 3-3 4-2" />
            </svg>
          </div>
          <p className="font-serif text-base md:text-lg text-white/70 italic tracking-wider">
            调一杯属于你的故事
          </p>
        </div>
      </motion.section>
    </div>
  );
};

export default Home;
