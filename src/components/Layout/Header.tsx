import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bell, Search } from 'react-feather';

const Header: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { path: '/recipes', label: '酒谱库' },
    { path: '/wines', label: '酒单' },
    { path: '/measurement', label: '计量助手' },
    { path: '/bar', label: '我的酒柜' },
    { path: '/ingredients', label: '材料百科' },
    { path: '/archives', label: '调酒档案' },
  ];

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-40 glass-nav hidden md:block"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
    >
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center border border-gold-500/30">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c9a96e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 22h8M12 11v11M12 11c-3 0-4-3-4-6s2-4 4-4 4 1 4 4-1 6-4 6z" />
              <path d="M12 5c1-2 3-3 4-2" />
            </svg>
          </div>
          <span className="text-lg font-serif text-white group-hover:text-gold-400 transition-colors tracking-wide">
            Mixology
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = location.pathname.startsWith(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-4 py-2 text-sm font-medium transition-colors rounded-lg ${
                  isActive
                    ? 'text-white'
                    : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.div
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-gold-500 rounded-full"
                    layoutId="nav-indicator"
                    transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <motion.button
            className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors hidden md:block"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Search size={18} />
          </motion.button>
          <motion.button
            className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors relative"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-gold-500 rounded-full" />
          </motion.button>
          <motion.div
            className="w-8 h-8 rounded-full bg-dark-700 border border-white/10 overflow-hidden hidden md:block"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-full h-full bg-gradient-to-br from-dark-600 to-dark-800 flex items-center justify-center">
              <span className="text-xs text-gray-400">U</span>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
