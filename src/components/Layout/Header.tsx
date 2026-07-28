import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { User } from 'react-feather';
import SearchBar from '../UI/SearchBar';

const Header: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { path: '/recipes', label: 'Recipes' },
    { path: '/measurement', label: 'Measurement' },
    { path: '/bar', label: 'My Bar' },
    { path: '/ingredients', label: 'Ingredients' },
    { path: '/archives', label: 'Archives' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-dark-900/80 backdrop-blur-glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-r from-gold-600 to-gold-400 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">B</span>
          </div>
          <span className="text-2xl font-serif text-white">Bartender</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`text-sm font-medium transition-colors ${
                location.pathname.startsWith(item.path)
                  ? 'text-gold-500'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <SearchBar
            placeholder="Search cocktails..."
            onSearch={(query) => console.log('Search:', query)}
            className="hidden lg:block w-64"
          />
          <button className="p-2 text-gray-300 hover:text-white transition-colors">
            <User size={24} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
