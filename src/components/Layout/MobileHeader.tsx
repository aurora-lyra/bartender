import React, { useState, useRef, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import { Menu, X, Bell } from 'react-feather';

const AnimatePresenceWrapper = AnimatePresence as any;

const MobileHeader: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const menuRef = useRef<HTMLDivElement>(null);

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

  const handleMenuDragEnd = useCallback((_: any, info: PanInfo) => {
    if (info.offset.y < -50 || info.velocity.y < -200) {
      setIsMenuOpen(false);
    }
  }, []);

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-40 glass-nav md:hidden safe-area-top"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
    >
      <div className="px-4 py-2.5 flex items-center justify-between">
        <motion.button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="p-2.5 text-gray-400 hover:text-white active:text-white active:bg-white/10 rounded-xl transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
          whileTap={{ scale: 0.9 }}
          aria-label={isMenuOpen ? '关闭菜单' : '打开菜单'}
        >
          <motion.div
            animate={{ rotate: isMenuOpen ? 90 : 0 }}
            transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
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
          className="p-2.5 text-gray-400 hover:text-white active:text-white active:bg-white/10 rounded-xl transition-colors relative min-w-[44px] min-h-[44px] flex items-center justify-center"
          whileTap={{ scale: 0.9 }}
          aria-label="通知"
        >
          <Bell size={22} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-gold-500 rounded-full" />
        </motion.button>
      </div>

      <AnimatePresenceWrapper>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[-1]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsMenuOpen(false)}
            />

            {/* Menu panel */}
            <motion.nav
              ref={menuRef}
              className="px-4 pb-4 overflow-hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={0.1}
              onDragEnd={handleMenuDragEnd}
            >
              <div className="glass-card rounded-xl p-2">
                {navItems.map((item, index) => {
                  const isActive = location.pathname.startsWith(item.path);
                  return (
                    <motion.div
                      key={item.path}
                      initial={{ x: -16, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: -16, opacity: 0 }}
                      transition={{ delay: index * 0.03, duration: 0.2 }}
                    >
                      <Link
                        to={item.path}
                        onClick={() => setIsMenuOpen(false)}
                        className={`flex items-center py-3.5 px-4 rounded-xl transition-all duration-150 text-sm min-h-[48px] active:bg-white/10 ${
                          isActive
                            ? 'text-gold-400 bg-gold-500/10'
                            : 'text-gray-300 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        {isActive && (
                          <motion.div
                            className="w-1 h-4 bg-gold-500 rounded-full mr-3"
                            layoutId="mobile-menu-indicator"
                          />
                        )}
                        <span className={isActive ? 'font-medium' : ''}>{item.label}</span>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
              {/* Swipe hint */}
              <div className="flex justify-center pt-3 pb-1">
                <motion.div
                  className="w-8 h-1 bg-white/10 rounded-full"
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 2, repeat: 2 }}
                />
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresenceWrapper>
    </motion.header>
  );
};

export default MobileHeader;
