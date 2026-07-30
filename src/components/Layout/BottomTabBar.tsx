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
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
    >
      <div className="flex justify-around py-2 px-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = location.pathname === tab.path;

          return (
            <Link
              key={tab.path}
              to={tab.path}
              className={`relative flex flex-col items-center py-2 px-3 transition-all duration-300 ${
                isActive ? 'text-gold-500' : 'text-gray-500'
              }`}
            >
              <motion.div
                whileTap={{ scale: 0.9 }}
                className="relative"
              >
                <Icon size={18} strokeWidth={isActive ? 2 : 1.5} />
                {isActive && (
                  <motion.div
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-gold-500 rounded-full"
                    layoutId="tab-indicator"
                    transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  />
                )}
              </motion.div>
              <span className="text-[10px] mt-1 font-medium">{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </motion.nav>
  );
};

export default BottomTabBar;
