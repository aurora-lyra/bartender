import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Bell } from 'react-feather';

const MobileHeader: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { path: '/recipes', label: 'Recipes' },
    { path: '/measurement', label: 'Measurement' },
    { path: '/bar', label: 'My Bar' },
    { path: '/ingredients', label: 'Ingredients' },
    { path: '/archives', label: 'Archives' },
    { path: '/yearbook', label: 'Yearbook' },
    { path: '/recommendation', label: 'Recommendation' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-dark-900/80 backdrop-blur-glass border-b border-white/10 md:hidden">
      <div className="px-4 py-4 flex items-center justify-between">
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="p-2 text-gray-300 hover:text-white transition-colors"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-r from-gold-600 to-gold-400 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">B</span>
          </div>
          <span className="text-xl font-serif text-white">Bartender</span>
        </Link>

        <button className="p-2 text-gray-300 hover:text-white transition-colors">
          <Bell size={24} />
        </button>
      </div>

      {isMenuOpen && (
        <nav className="px-4 pb-4 bg-dark-900/95 backdrop-blur-glass">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsMenuOpen(false)}
              className="block py-3 text-gray-300 hover:text-white transition-colors border-b border-white/5"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
};

export default MobileHeader;
