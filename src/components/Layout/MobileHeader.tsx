import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Bell } from 'react-feather';

const AnimatePresenceWrapper = AnimatePresence as any;

const MobileHeader: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { path: '/recipes', label: '酒谱库' },
    { path: '/wines', label: '酒单' },
    { path: '/measurement', label: '计量助手' },
    { path: '/bar', label: '我的酒柜' },
    { path: '/ingredients', label: '材料百科' },
    { path: '/archives', label: '调酒档案' },
    { path: '/yearbook', label: '调酒年鉴' },
    { path: '/recommendation', label: '今日推荐' },
  ];

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-40 glass-nav md:hidden"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
    >
      <div className="px-4 py-3 flex items-center justify-between">
        <motion.button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
          whileTap={{ scale: 0.9 }}
        >
          <motion.div
            animate={{ rotate: isMenuOpen ? 90 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </motion.div>
        </motion.button>

        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center border border-gold-500/30">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c9a96e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 22h8M12 11v11M12 11c-3 0-4-3-4-6s2-4 4-4 4 1 4 4-1 6-4 6z" />
              <path d="M12 5c1-2 3-3 4-2" />
            </svg>
          </div>
          <span className="text-base font-serif text-white tracking-wide">Mixology</span>
        </Link>

        <motion.button
          className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors relative"
          whileTap={{ scale: 0.9 }}
        >
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-gold-500 rounded-full" />
        </motion.button>
      </div>

      <AnimatePresenceWrapper>
        {isMenuOpen && (
          <motion.nav
            className="px-4 pb-4 overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="glass-card rounded-xl p-2">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.path}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -20, opacity: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                >
                  <Link
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className="block py-3 px-4 text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-all duration-200 text-sm"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresenceWrapper>
    </motion.header>
  );
};

export default MobileHeader;
