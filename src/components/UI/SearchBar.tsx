import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'react-feather';

interface SearchBarProps {
  placeholder?: string;
  onSearch: (query: string) => void;
  className?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = 'Search...',
  onSearch,
  className = '',
}) => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} className={`relative ${className}`}>
      <motion.div
        className="relative"
        animate={{
          boxShadow: isFocused
            ? '0 0 20px rgba(201, 169, 110, 0.15)'
            : '0 0 0px rgba(201, 169, 110, 0)',
        }}
        transition={{ duration: 0.3 }}
        style={{ borderRadius: '0.5rem' }}
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          className="w-full glass-input rounded-lg py-3 px-4 pl-12 text-white placeholder-gray-400 focus:outline-none"
        />
        <Search
          className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 transition-colors"
          size={20}
        />
      </motion.div>
    </form>
  );
};

export default SearchBar;
