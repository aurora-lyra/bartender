import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, BookOpen, Droplet, Heart, User } from 'react-feather';

const BottomTabBar: React.FC = () => {
  const location = useLocation();

  const tabs = [
    { path: '/', icon: Home, label: '首页' },
    { path: '/recipes', icon: BookOpen, label: '酒谱' },
    { path: '/recommendation', icon: Droplet, label: '推荐' },
    { path: '/archives', icon: Heart, label: '收藏' },
    { path: '/bar', icon: User, label: '我的' },
  ];

  return (
    <motion.nav
      className="fixed bottom-0 left-0 right-0 z-40 glass-tabbar md:hidden"
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
    >
      <div className="flex justify-around px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom,0px))]">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = location.pathname === tab.path;

          return (
            <Link
              key={tab.path}
              to={tab.path}
              className={`relative flex flex-col items-center justify-center py-1.5 px-3 min-w-[52px] min-h-[48px] transition-all duration-200 touch-ripple rounded-xl ${
                isActive ? 'text-gold-500' : 'text-gray-500 active:text-gray-300'
              }`}
            >
              <motion.div
                whileTap={{ scale: 0.85 }}
                transition={{ duration: 0.1 }}
                className="relative"
              >
                <Icon size={20} strokeWidth={isActive ? 2.2 : 1.5} />
                {isActive && (
                  <motion.div
                    className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-gold-500 rounded-full"
                    layoutId="tab-indicator"
                    transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
                  />
                )}
              </motion.div>
              <span className="text-[11px] mt-1 font-medium leading-none">{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </motion.nav>
  );
};

export default BottomTabBar;
