import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { headerNavItems } from '../../constants/navigation';

const Header: React.FC = () => {
  const location = useLocation();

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
          {headerNavItems.map((item) => {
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

        {/* 搜索 / 通知 / 用户功能待后续版本实现 */}
        <div className="w-10" aria-hidden="true" />
      </div>
    </motion.header>
  );
};

export default Header;
