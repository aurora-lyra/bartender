import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, BookOpen, Droplet, Heart, User } from 'react-feather';

const BottomTabBar: React.FC = () => {
  const location = useLocation();

  const tabs = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/recipes', icon: BookOpen, label: 'Recipes' },
    { path: '/recommendation', icon: Droplet, label: 'Mix' },
    { path: '/archives', icon: Heart, label: 'Favorites' },
    { path: '/bar', icon: User, label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-dark-900/90 backdrop-blur-glass border-t border-white/10 md:hidden">
      <div className="flex justify-around py-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = location.pathname === tab.path;
          
          return (
            <Link
              key={tab.path}
              to={tab.path}
              className={`flex flex-col items-center py-2 px-3 transition-colors ${
                isActive ? 'text-gold-500' : 'text-gray-400'
              }`}
            >
              <Icon size={20} />
              <span className="text-xs mt-1">{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomTabBar;
