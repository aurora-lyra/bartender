# Bartender Web Application Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use compose:subagent (recommended) or compose:execute to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a comprehensive bartender web application with cocktail recipes, measurement assistant, personal bar inventory, ingredient encyclopedia, and AI-powered recommendations.

**Architecture:** Single-page React application with TypeScript, featuring dark glassmorphism design, responsive layout, and local storage persistence.

**Tech Stack:** React 18, TypeScript, Tailwind CSS, Framer Motion, React Router v6, LocalStorage/IndexedDB, MiMo API

## Global Constraints

- Dark theme with glassmorphism effects (background: #121212, cards: rgba(30,30,30,0.7) with backdrop-filter: blur(10px))
- Gold accent color: #c9a96e
- Typography: Playfair Display for headings, Inter for body, Noto Sans SC for Chinese
- Responsive design: Desktop (>1024px), Tablet (768-1024px), Mobile (<768px)
- All data stored locally (LocalStorage/IndexedDB)
- API key: sk-c6hcad11kxv4itgdugs48e1szzjimjzvkbvn783ljr69fy93

---

## File Structure

### Core Application Files
- `src/App.tsx` - Main application component with routing
- `src/index.tsx` - Application entry point
- `src/index.css` - Global styles and Tailwind imports

### Components
- `src/components/Layout/Header.tsx` - Desktop header with navigation
- `src/components/Layout/MobileHeader.tsx` - Mobile header with hamburger menu
- `src/components/Layout/BottomTabBar.tsx` - Mobile bottom navigation
- `src/components/Layout/Sidebar.tsx` - Optional sidebar for filters
- `src/components/UI/GlassCard.tsx` - Reusable glassmorphism card component
- `src/components/UI/GradientButton.tsx` - Gold gradient button component
- `src/components/UI/SearchBar.tsx` - Search input component
- `src/components/UI/RatingStars.tsx` - Star rating component
- `src/components/UI/LoadingSkeleton.tsx` - Loading state component

### Pages
- `src/pages/Home.tsx` - Dashboard/home page
- `src/pages/Recipes.tsx` - Cocktail recipe database
- `src/pages/RecipeDetail.tsx` - Individual recipe view
- `src/pages/Measurement.tsx` - Measurement assistant
- `src/pages/Bar.tsx` - Personal bar inventory
- `src/pages/Ingredients.tsx` - Ingredient encyclopedia
- `src/pages/IngredientDetail.tsx` - Individual ingredient view
- `src/pages/Archives.tsx` - Cocktail archives
- `src/pages/Yearbook.tsx` - Annual cocktail statistics
- `src/pages/Recommendation.tsx` - Today's recommendation

### Data & State
- `src/data/cocktails.json` - Static cocktail database
- `src/data/ingredients.json` - Static ingredient database
- `src/context/AppContext.tsx` - Global application state
- `src/context/BarContext.tsx` - Bar inventory state
- `src/context/ArchiveContext.tsx` - Cocktail records state
- `src/hooks/useLocalStorage.ts` - LocalStorage hook
- `src/hooks/useIndexedDB.ts` - IndexedDB hook

### Services
- `src/services/aiService.ts` - MiMo API integration
- `src/services/storageService.ts` - Data persistence layer
- `src/services/recommendationService.ts` - Recommendation logic

### Types
- `src/types/cocktail.ts` - Cocktail type definitions
- `src/types/ingredient.ts` - Ingredient type definitions
- `src/types/user.ts` - User data types

### Utilities
- `src/utils/calculations.ts` - Measurement calculations
- `src/utils/formatting.ts` - Data formatting helpers
- `src/utils/validation.ts` - Input validation

### Assets
- `src/assets/images/` - Local images (if any)
- `src/assets/icons/` - Custom icons

---

## Task 1: Project Setup & Configuration

**Covers:** S3, S4

**Files:**
- Create: `package.json`, `tsconfig.json`, `tailwind.config.js`, `postcss.config.js`
- Create: `src/index.tsx`, `src/App.tsx`, `src/index.css`
- Create: `public/index.html`

**Interfaces:**
- Produces: React application foundation with TypeScript, Tailwind CSS, and routing setup

- [ ] **Step 1: Initialize React project with TypeScript**

```bash
npx create-react-app bartender --template typescript
cd bartender
```

- [ ] **Step 2: Install dependencies**

```bash
npm install react-router-dom framer-motion
npm install -D tailwindcss postcss autoprefixer @types/react-router-dom
```

- [ ] **Step 3: Configure Tailwind CSS**

```bash
npx tailwindcss init -p
```

Update `tailwind.config.js`:
```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'glass': 'rgba(30, 30, 30, 0.7)',
        'gold': {
          400: '#d4b87a',
          500: '#c9a96e',
          600: '#b8976a',
        },
        'dark': {
          900: '#121212',
          800: '#1a1a1a',
          700: '#2a2a2a',
        }
      },
      fontFamily: {
        'serif': ['Playfair Display', 'serif'],
        'sans': ['Inter', 'sans-serif'],
        'chinese': ['Noto Sans SC', 'sans-serif'],
      },
      backdropBlur: {
        'glass': '10px',
      }
    },
  },
  plugins: [],
}
```

- [ ] **Step 4: Create global CSS**

Update `src/index.css`:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&family=Noto+Sans+SC:wght@300;400;500;700&display=swap');

body {
  @apply bg-dark-900 text-white font-sans;
  font-family: 'Inter', 'Noto Sans SC', sans-serif;
}

h1, h2, h3, h4, h5, h6 {
  font-family: 'Playfair Display', serif;
}

.glass-card {
  @apply bg-glass backdrop-blur-glass border border-white/10 rounded-2xl;
}

.gradient-button {
  @apply bg-gradient-to-r from-gold-600 to-gold-400 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-gold-500/25;
}
```

- [ ] **Step 5: Set up routing**

Update `src/App.tsx`:
```tsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Recipes from './pages/Recipes';
import RecipeDetail from './pages/RecipeDetail';
import Measurement from './pages/Measurement';
import Bar from './pages/Bar';
import Ingredients from './pages/Ingredients';
import IngredientDetail from './pages/IngredientDetail';
import Archives from './pages/Archives';
import Yearbook from './pages/Yearbook';
import Recommendation from './pages/Recommendation';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-dark-900">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recipes" element={<Recipes />} />
          <Route path="/recipes/:id" element={<RecipeDetail />} />
          <Route path="/measurement" element={<Measurement />} />
          <Route path="/bar" element={<Bar />} />
          <Route path="/ingredients" element={<Ingredients />} />
          <Route path="/ingredients/:id" element={<IngredientDetail />} />
          <Route path="/archives" element={<Archives />} />
          <Route path="/yearbook" element={<Yearbook />} />
          <Route path="/recommendation" element={<Recommendation />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
```

- [ ] **Step 6: Create placeholder pages**

Create `src/pages/Home.tsx`:
```tsx
import React from 'react';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-dark-900 p-8">
      <h1 className="text-4xl font-serif text-white mb-8">Bartender</h1>
      <p className="text-gray-300">Welcome to your personal cocktail companion</p>
    </div>
  );
};

export default Home;
```

Repeat for other pages with appropriate titles.

- [ ] **Step 7: Test the setup**

```bash
npm start
```

Expected: Application runs without errors, shows home page

- [ ] **Step 8: Commit**

```bash
git add .
git commit -m "feat: initialize project with React, TypeScript, and Tailwind CSS"
```

---

## Task 2: Design System Components

**Covers:** S5

**Files:**
- Create: `src/components/UI/GlassCard.tsx`
- Create: `src/components/UI/GradientButton.tsx`
- Create: `src/components/UI/SearchBar.tsx`
- Create: `src/components/UI/RatingStars.tsx`
- Create: `src/components/UI/LoadingSkeleton.tsx`

**Interfaces:**
- Produces: Reusable UI components following the design system

- [ ] **Step 1: Create GlassCard component**

```tsx
import React from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

const GlassCard: React.FC<GlassCardProps> = ({ 
  children, 
  className = '', 
  hover = true,
  onClick 
}) => {
  return (
    <motion.div
      className={`glass-card p-6 ${className}`}
      whileHover={hover ? { y: -2, boxShadow: '0 8px 30px rgba(0, 0, 0, 0.4)' } : {}}
      whileTap={onClick ? { scale: 0.98 } : {}}
      onClick={onClick}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;
```

- [ ] **Step 2: Create GradientButton component**

```tsx
import React from 'react';
import { motion } from 'framer-motion';

interface GradientButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const GradientButton: React.FC<GradientButtonProps> = ({ 
  children, 
  onClick, 
  disabled = false,
  className = '',
  size = 'md'
}) => {
  const sizeClasses = {
    sm: 'py-2 px-4 text-sm',
    md: 'py-3 px-6 text-base',
    lg: 'py-4 px-8 text-lg'
  };

  return (
    <motion.button
      className={`gradient-button ${sizeClasses[size]} ${className} ${
        disabled ? 'opacity-50 cursor-not-allowed' : ''
      }`}
      onClick={onClick}
      disabled={disabled}
      whileHover={!disabled ? { scale: 1.02 } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
    >
      {children}
    </motion.button>
  );
};

export default GradientButton;
```

- [ ] **Step 3: Create SearchBar component**

```tsx
import React, { useState } from 'react';
import { Search } from 'react-feather';

interface SearchBarProps {
  placeholder?: string;
  onSearch: (query: string) => void;
  className?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({ 
  placeholder = 'Search...', 
  onSearch,
  className = ''
}) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} className={`relative ${className}`}>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-dark-700 border border-white/10 rounded-lg py-3 px-4 pl-12 text-white placeholder-gray-400 focus:outline-none focus:border-gold-500 transition-colors"
      />
      <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
    </form>
  );
};

export default SearchBar;
```

- [ ] **Step 4: Create RatingStars component**

```tsx
import React from 'react';
import { Star } from 'react-feather';

interface RatingStarsProps {
  rating: number;
  maxRating?: number;
  onRatingChange?: (rating: number) => void;
  readonly?: boolean;
  size?: number;
}

const RatingStars: React.FC<RatingStarsProps> = ({ 
  rating, 
  maxRating = 5, 
  onRatingChange,
  readonly = false,
  size = 20
}) => {
  const handleClick = (index: number) => {
    if (!readonly && onRatingChange) {
      onRatingChange(index + 1);
    }
  };

  return (
    <div className="flex gap-1">
      {Array.from({ length: maxRating }, (_, index) => (
        <button
          key={index}
          onClick={() => handleClick(index)}
          className={`transition-colors ${
            readonly ? 'cursor-default' : 'cursor-pointer hover:text-gold-400'
          } ${index < rating ? 'text-gold-500' : 'text-gray-500'}`}
          disabled={readonly}
        >
          <Star size={size} fill={index < rating ? 'currentColor' : 'none'} />
        </button>
      ))}
    </div>
  );
};

export default RatingStars;
```

- [ ] **Step 5: Create LoadingSkeleton component**

```tsx
import React from 'react';

interface LoadingSkeletonProps {
  className?: string;
  lines?: number;
}

const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({ 
  className = '',
  lines = 3
}) => {
  return (
    <div className={`animate-pulse ${className}`}>
      {Array.from({ length: lines }, (_, index) => (
        <div
          key={index}
          className={`bg-dark-700 rounded-lg mb-3 ${
            index === lines - 1 ? 'w-3/4' : 'w-full'
          } h-4`}
        />
      ))}
    </div>
  );
};

export default LoadingSkeleton;
```

- [ ] **Step 6: Test components**

Create a simple test page to verify all components render correctly.

- [ ] **Step 7: Commit**

```bash
git add src/components/UI/
git commit -m "feat: add design system components (GlassCard, GradientButton, SearchBar, RatingStars, LoadingSkeleton)"
```

---

## Task 3: Layout Components

**Covers:** S8

**Files:**
- Create: `src/components/Layout/Header.tsx`
- Create: `src/components/Layout/MobileHeader.tsx`
- Create: `src/components/Layout/BottomTabBar.tsx`
- Create: `src/components/Layout/Layout.tsx`

**Interfaces:**
- Produces: Application layout structure with responsive navigation

- [ ] **Step 1: Create Header component**

```tsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, User } from 'react-feather';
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
```

- [ ] **Step 2: Create MobileHeader component**

```tsx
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
```

- [ ] **Step 3: Create BottomTabBar component**

```tsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, BookOpen, Droplets, Heart, User } from 'react-feather';

const BottomTabBar: React.FC = () => {
  const location = useLocation();

  const tabs = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/recipes', icon: BookOpen, label: 'Recipes' },
    { path: '/recommendation', icon: Droplets, label: 'Mix' },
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
```

- [ ] **Step 4: Create Layout component**

```tsx
import React from 'react';
import Header from './Header';
import MobileHeader from './MobileHeader';
import BottomTabBar from './BottomTabBar';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-dark-900">
      <Header />
      <MobileHeader />
      
      <main className="pt-20 pb-20 md:pb-8">
        {children}
      </main>
      
      <BottomTabBar />
    </div>
  );
};

export default Layout;
```

- [ ] **Step 5: Update App.tsx to use Layout**

```tsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Home from './pages/Home';
import Recipes from './pages/Recipes';
import RecipeDetail from './pages/RecipeDetail';
import Measurement from './pages/Measurement';
import Bar from './pages/Bar';
import Ingredients from './pages/Ingredients';
import IngredientDetail from './pages/IngredientDetail';
import Archives from './pages/Archives';
import Yearbook from './pages/Yearbook';
import Recommendation from './pages/Recommendation';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recipes" element={<Recipes />} />
          <Route path="/recipes/:id" element={<RecipeDetail />} />
          <Route path="/measurement" element={<Measurement />} />
          <Route path="/bar" element={<Bar />} />
          <Route path="/ingredients" element={<Ingredients />} />
          <Route path="/ingredients/:id" element={<IngredientDetail />} />
          <Route path="/archives" element={<Archives />} />
          <Route path="/yearbook" element={<Yearbook />} />
          <Route path="/recommendation" element={<Recommendation />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
```

- [ ] **Step 6: Test layout**

```bash
npm start
```

Expected: Application shows header on desktop, mobile header and bottom tab bar on mobile

- [ ] **Step 7: Commit**

```bash
git add src/components/Layout/
git commit -m "feat: add responsive layout components with navigation"
```

---

## Task 4: Data Models & Static Data

**Covers:** S7

**Files:**
- Create: `src/types/cocktail.ts`
- Create: `src/types/ingredient.ts`
- Create: `src/types/user.ts`
- Create: `src/data/cocktails.json`
- Create: `src/data/ingredients.json`

**Interfaces:**
- Produces: Type definitions and static data for cocktails and ingredients

- [ ] **Step 1: Create cocktail types**

```typescript
// src/types/cocktail.ts
export interface CocktailIngredient {
  id: string;
  name: string;
  amount: number;
  unit: string;
  optional: boolean;
}

export interface Variation {
  name: string;
  description: string;
  ingredients: CocktailIngredient[];
}

export interface Cocktail {
  id: string;
  name: string;
  nameEn: string;
  baseSpirit: string;
  taste: string[];
  color: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  occasion: string[];
  ingredients: CocktailIngredient[];
  instructions: string[];
  variations: Variation[];
  image: string;
  tags: string[];
}
```

- [ ] **Step 2: Create ingredient types**

```typescript
// src/types/ingredient.ts
export interface Ingredient {
  id: string;
  name: string;
  nameEn: string;
  category: string;
  flavor: string[];
  pairsWith: string[];
  cocktails: string[];
  image: string;
  description: string;
  storageTips: string;
  substitutes: string[];
}
```

- [ ] **Step 3: Create user types**

```typescript
// src/types/user.ts
export interface UserInventory {
  id: string;
  ingredientId: string;
  brand: string;
  quantity: number;
  unit: string;
  purchaseDate: string;
}

export interface CocktailRecord {
  id: string;
  cocktailId: string;
  rating: number;
  notes: string;
  date: string;
  ingredients: { id: string; amount: number; unit: string }[];
}

export interface UserPreferences {
  theme: 'dark' | 'light';
  measurementUnit: 'ml' | 'oz' | 'parts';
  language: 'en' | 'zh';
}
```

- [ ] **Step 4: Create static cocktail data**

Create `src/data/cocktails.json` with 10 classic cocktails:
```json
[
  {
    "id": "old-fashioned",
    "name": "古典鸡尾酒",
    "nameEn": "Old Fashioned",
    "baseSpirit": "whiskey",
    "taste": ["strong", "bitter", "sweet"],
    "color": "amber",
    "difficulty": "beginner",
    "occasion": ["casual", "celebration"],
    "ingredients": [
      { "id": "bourbon", "name": "波本威士忌", "amount": 60, "unit": "ml", "optional": false },
      { "id": "sugar", "name": "方糖", "amount": 1, "unit": "块", "optional": false },
      { "id": "bitters", "name": "安格斯特拉苦精", "amount": 2, "unit": "滴", "optional": false },
      { "id": "orange-peel", "name": "橙皮", "amount": 1, "unit": "片", "optional": false }
    ],
    "instructions": [
      "将方糖放入古典杯中",
      "滴入苦精，加入少量水",
      "搅拌至方糖溶解",
      "加入冰块",
      "倒入波本威士忌",
      "搅拌均匀",
      "用橙皮装饰"
    ],
    "variations": [
      {
        "name": "威士忌古典",
        "description": "使用黑麦威士忌替代波本",
        "ingredients": [
          { "id": "rye-whiskey", "name": "黑麦威士忌", "amount": 60, "unit": "ml", "optional": false },
          { "id": "sugar", "name": "方糖", "amount": 1, "unit": "块", "optional": false },
          { "id": "bitters", "name": "安格斯特拉苦精", "amount": 2, "unit": "滴", "optional": false },
          { "id": "orange-peel", "name": "橙皮", "amount": 1, "unit": "片", "optional": false }
        ]
      }
    ],
    "image": "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800",
    "tags": ["classic", "whiskey", "strong"]
  },
  // Add 9 more cocktails...
]
```

- [ ] **Step 5: Create static ingredient data**

Create `src/data/ingredients.json` with common ingredients:
```json
[
  {
    "id": "bourbon",
    "name": "波本威士忌",
    "nameEn": "Bourbon",
    "category": "whiskey",
    "flavor": ["sweet", "vanilla", "caramel", "oak"],
    "pairsWith": ["sugar", "bitters", "orange", "cherry"],
    "cocktails": ["old-fashioned", "mint-julep", "whiskey-sour"],
    "image": "https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=800",
    "description": "波本威士忌是一种美国威士忌，主要由玉米酿造，口感甜美，带有香草和焦糖的味道。",
    "storageTips": "存放在阴凉避光处，开封后可保存1-2年。",
    "substitutes": ["rye-whiskey", "tennessee-whiskey"]
  },
  // Add more ingredients...
]
```

- [ ] **Step 6: Test data loading**

Update `src/pages/Home.tsx` to load and display data:
```tsx
import React, { useEffect, useState } from 'react';
import { Cocktail } from '../types/cocktail';
import cocktailsData from '../data/cocktails.json';

const Home: React.FC = () => {
  const [cocktails, setCocktails] = useState<Cocktail[]>([]);

  useEffect(() => {
    setCocktails(cocktailsData);
  }, []);

  return (
    <div className="min-h-screen bg-dark-900 p-8">
      <h1 className="text-4xl font-serif text-white mb-8">Bartender</h1>
      <p className="text-gray-300 mb-4">Loaded {cocktails.length} cocktails</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cocktails.slice(0, 4).map((cocktail) => (
          <div key={cocktail.id} className="glass-card p-4">
            <h3 className="text-white font-serif">{cocktail.name}</h3>
            <p className="text-gray-400 text-sm">{cocktail.nameEn}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
```

- [ ] **Step 7: Test data display**

```bash
npm start
```

Expected: Home page displays 4 cocktail cards with data from JSON

- [ ] **Step 8: Commit**

```bash
git add src/types/ src/data/
git commit -m "feat: add data models and static cocktail/ingredient data"
```

---

## Task 5: State Management

**Covers:** S7.2

**Files:**
- Create: `src/context/AppContext.tsx`
- Create: `src/context/BarContext.tsx`
- Create: `src/context/ArchiveContext.tsx`
- Create: `src/hooks/useLocalStorage.ts`
- Create: `src/hooks/useIndexedDB.ts`

**Interfaces:**
- Produces: State management for user data with persistence

- [ ] **Step 1: Create useLocalStorage hook**

```typescript
// src/hooks/useLocalStorage.ts
import { useState, useEffect } from 'react';

function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((val: T) => T)) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}

export default useLocalStorage;
```

- [ ] **Step 2: Create useIndexedDB hook**

```typescript
// src/hooks/useIndexedDB.ts
import { useState, useEffect } from 'react';

const DB_NAME = 'bartender-db';
const DB_VERSION = 1;

function useIndexedDB<T>(storeName: string, key: string, initialValue: T): [T, (value: T) => void] {
  const [storedValue, setStoredValue] = useState<T>(initialValue);
  const [db, setDb] = useState<IDBDatabase | null>(null);

  useEffect(() => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => {
      console.error('Error opening IndexedDB');
    };

    request.onsuccess = () => {
      setDb(request.result);
    };

    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(storeName)) {
        database.createObjectStore(storeName, { keyPath: 'id' });
      }
    };
  }, [storeName]);

  useEffect(() => {
    if (!db) return;

    const transaction = db.transaction(storeName, 'readonly');
    const store = transaction.objectStore(storeName);
    const request = store.get(key);

    request.onsuccess = () => {
      if (request.result) {
        setStoredValue(request.result.value);
      }
    };
  }, [db, storeName, key]);

  const setValue = (value: T) => {
    if (!db) return;

    const transaction = db.transaction(storeName, 'readwrite');
    const store = transaction.objectStore(storeName);
    store.put({ id: key, value });

    setStoredValue(value);
  };

  return [storedValue, setValue];
}

export default useIndexedDB;
```

- [ ] **Step 3: Create AppContext**

```typescript
// src/context/AppContext.tsx
import React, { createContext, useContext, ReactNode } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { UserPreferences } from '../types/user';

interface AppContextType {
  preferences: UserPreferences;
  updatePreferences: (prefs: Partial<UserPreferences>) => void;
}

const defaultPreferences: UserPreferences = {
  theme: 'dark',
  measurementUnit: 'ml',
  language: 'zh',
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [preferences, setPreferences] = useLocalStorage<UserPreferences>(
    'user-preferences',
    defaultPreferences
  );

  const updatePreferences = (prefs: Partial<UserPreferences>) => {
    setPreferences((prev) => ({ ...prev, ...prefs }));
  };

  return (
    <AppContext.Provider value={{ preferences, updatePreferences }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export default AppContext;
```

- [ ] **Step 4: Create BarContext**

```typescript
// src/context/BarContext.tsx
import React, { createContext, useContext, ReactNode, useCallback } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { UserInventory } from '../types/user';

interface BarContextType {
  inventory: UserInventory[];
  addToInventory: (item: Omit<UserInventory, 'id'>) => void;
  removeFromInventory: (id: string) => void;
  updateInventoryItem: (id: string, updates: Partial<UserInventory>) => void;
  getIngredientQuantity: (ingredientId: string) => number;
}

const BarContext = createContext<BarContextType | undefined>(undefined);

export const BarProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [inventory, setInventory] = useLocalStorage<UserInventory[]>('bar-inventory', []);

  const addToInventory = useCallback((item: Omit<UserInventory, 'id'>) => {
    const newItem: UserInventory = {
      ...item,
      id: `inv-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    };
    setInventory((prev) => [...prev, newItem]);
  }, [setInventory]);

  const removeFromInventory = useCallback((id: string) => {
    setInventory((prev) => prev.filter((item) => item.id !== id));
  }, [setInventory]);

  const updateInventoryItem = useCallback((id: string, updates: Partial<UserInventory>) => {
    setInventory((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
  }, [setInventory]);

  const getIngredientQuantity = useCallback((ingredientId: string) => {
    return inventory
      .filter((item) => item.ingredientId === ingredientId)
      .reduce((total, item) => total + item.quantity, 0);
  }, [inventory]);

  return (
    <BarContext.Provider
      value={{
        inventory,
        addToInventory,
        removeFromInventory,
        updateInventoryItem,
        getIngredientQuantity,
      }}
    >
      {children}
    </BarContext.Provider>
  );
};

export const useBar = (): BarContextType => {
  const context = useContext(BarContext);
  if (!context) {
    throw new Error('useBar must be used within a BarProvider');
  }
  return context;
};

export default BarContext;
```

- [ ] **Step 5: Create ArchiveContext**

```typescript
// src/context/ArchiveContext.tsx
import React, { createContext, useContext, ReactNode, useCallback } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { CocktailRecord } from '../types/user';

interface ArchiveContextType {
  records: CocktailRecord[];
  addRecord: (record: Omit<CocktailRecord, 'id'>) => void;
  removeRecord: (id: string) => void;
  updateRecord: (id: string, updates: Partial<CocktailRecord>) => void;
  getRecordsByCocktail: (cocktailId: string) => CocktailRecord[];
  getRecordsByDateRange: (startDate: string, endDate: string) => CocktailRecord[];
}

const ArchiveContext = createContext<ArchiveContextType | undefined>(undefined);

export const ArchiveProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [records, setRecords] = useLocalStorage<CocktailRecord[]>('cocktail-records', []);

  const addRecord = useCallback((record: Omit<CocktailRecord, 'id'>) => {
    const newRecord: CocktailRecord = {
      ...record,
      id: `rec-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    };
    setRecords((prev) => [...prev, newRecord]);
  }, [setRecords]);

  const removeRecord = useCallback((id: string) => {
    setRecords((prev) => prev.filter((record) => record.id !== id));
  }, [setRecords]);

  const updateRecord = useCallback((id: string, updates: Partial<CocktailRecord>) => {
    setRecords((prev) =>
      prev.map((record) => (record.id === id ? { ...record, ...updates } : record))
    );
  }, [setRecords]);

  const getRecordsByCocktail = useCallback((cocktailId: string) => {
    return records.filter((record) => record.cocktailId === cocktailId);
  }, [records]);

  const getRecordsByDateRange = useCallback((startDate: string, endDate: string) => {
    return records.filter((record) => {
      const recordDate = new Date(record.date);
      return recordDate >= new Date(startDate) && recordDate <= new Date(endDate);
    });
  }, [records]);

  return (
    <ArchiveContext.Provider
      value={{
        records,
        addRecord,
        removeRecord,
        updateRecord,
        getRecordsByCocktail,
        getRecordsByDateRange,
      }}
    >
      {children}
    </ArchiveContext.Provider>
  );
};

export const useArchive = (): ArchiveContextType => {
  const context = useContext(ArchiveContext);
  if (!context) {
    throw new Error('useArchive must be used within an ArchiveProvider');
  }
  return context;
};

export default ArchiveContext;
```

- [ ] **Step 6: Update App.tsx with providers**

```tsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { BarProvider } from './context/BarContext';
import { ArchiveProvider } from './context/ArchiveContext';
import Layout from './components/Layout/Layout';
import Home from './pages/Home';
import Recipes from './pages/Recipes';
import RecipeDetail from './pages/RecipeDetail';
import Measurement from './pages/Measurement';
import Bar from './pages/Bar';
import Ingredients from './pages/Ingredients';
import IngredientDetail from './pages/IngredientDetail';
import Archives from './pages/Archives';
import Yearbook from './pages/Yearbook';
import Recommendation from './pages/Recommendation';

function App() {
  return (
    <AppProvider>
      <BarProvider>
        <ArchiveProvider>
          <Router>
            <Layout>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/recipes" element={<Recipes />} />
                <Route path="/recipes/:id" element={<RecipeDetail />} />
                <Route path="/measurement" element={<Measurement />} />
                <Route path="/bar" element={<Bar />} />
                <Route path="/ingredients" element={<Ingredients />} />
                <Route path="/ingredients/:id" element={<IngredientDetail />} />
                <Route path="/archives" element={<Archives />} />
                <Route path="/yearbook" element={<Yearbook />} />
                <Route path="/recommendation" element={<Recommendation />} />
              </Routes>
            </Layout>
          </Router>
        </ArchiveProvider>
      </BarProvider>
    </AppProvider>
  );
}

export default App;
```

- [ ] **Step 7: Test state management**

```bash
npm start
```

Expected: Application runs without errors, state persists in localStorage

- [ ] **Step 8: Commit**

```bash
git add src/context/ src/hooks/
git commit -m "feat: add state management with localStorage and IndexedDB"
```

---

## Task 6: Home Page

**Covers:** S8.1, S8.2

**Files:**
- Modify: `src/pages/Home.tsx`

**Interfaces:**
- Consumes: Cocktail data, navigation links
- Produces: Dashboard with feature cards and recommendations

- [ ] **Step 1: Create hero section**

```tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import GlassCard from '../components/UI/GlassCard';
import GradientButton from '../components/UI/GradientButton';

const Home: React.FC = () => {
  const featureCards = [
    {
      title: 'Cocktail Recipes',
      description: 'Explore our collection of classic cocktails',
      icon: '🍸',
      link: '/recipes',
    },
    {
      title: 'Measurement Assistant',
      description: 'Convert and calculate ingredient amounts',
      icon: '⚖️',
      link: '/measurement',
    },
    {
      title: 'My Bar',
      description: 'Track your ingredients and inventory',
      icon: '🥃',
      link: '/bar',
    },
    {
      title: 'Ingredient Encyclopedia',
      description: 'Learn about spirits and mixers',
      icon: '📚',
      link: '/ingredients',
    },
  ];

  const recommendationCards = [
    {
      title: 'Recommend by Ingredients',
      description: 'Find cocktails you can make with what you have',
      link: '/recommendation',
    },
    {
      title: 'Random Recommendation',
      description: 'Discover something new today',
      link: '/recommendation',
    },
  ];

  return (
    <div className="min-h-screen bg-dark-900">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900/50 to-dark-900 z-10" />
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=1920)',
          }}
        />
        
        <motion.div
          className="relative z-20 text-center px-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-serif text-white mb-4">
            Bartender
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Your personal cocktail companion. Discover, create, and perfect your mixology skills.
          </p>
          <GradientButton size="lg">
            <Link to="/recipes">Explore Recipes</Link>
          </GradientButton>
        </motion.div>
      </section>

      {/* Feature Cards */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-serif text-white mb-8">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featureCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link to={card.link}>
                <GlassCard className="h-full">
                  <div className="text-4xl mb-4">{card.icon}</div>
                  <h3 className="text-xl font-serif text-white mb-2">{card.title}</h3>
                  <p className="text-gray-400">{card.description}</p>
                </GlassCard>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Recommendations */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-serif text-white mb-8">Recommendations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {recommendationCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link to={card.link}>
                <GlassCard>
                  <h3 className="text-xl font-serif text-white mb-2">{card.title}</h3>
                  <p className="text-gray-400">{card.description}</p>
                </GlassCard>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Today's Inspiration */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-serif text-white mb-8">Today's Inspiration</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link to="/recommendation">
            <GlassCard>
              <h3 className="text-xl font-serif text-white mb-2">What's Your Mood?</h3>
              <p className="text-gray-400">
                Tell us how you're feeling and we'll suggest the perfect cocktail
              </p>
            </GlassCard>
          </Link>
          <Link to="/archives">
            <GlassCard>
              <h3 className="text-xl font-serif text-white mb-2">Your Collection</h3>
              <p className="text-gray-400">
                View your saved recipes and cocktail history
              </p>
            </GlassCard>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
```

- [ ] **Step 2: Test home page**

```bash
npm start
```

Expected: Home page shows hero section, feature cards, recommendations, and inspiration sections

- [ ] **Step 3: Commit**

```bash
git add src/pages/Home.tsx
git commit -m "feat: implement home page with hero section and feature cards"
```

---

## Task 7: Recipe Database Page

**Covers:** S6.1

**Files:**
- Create: `src/pages/Recipes.tsx`
- Create: `src/pages/RecipeDetail.tsx`

**Interfaces:**
- Consumes: Cocktail data, search functionality
- Produces: Browsable recipe database with filtering

- [ ] **Step 1: Create Recipes page with filtering**

```tsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import GlassCard from '../components/UI/GlassCard';
import SearchBar from '../components/UI/SearchBar';
import { Cocktail } from '../types/cocktail';
import cocktailsData from '../data/cocktails.json';

const Recipes: React.FC = () => {
  const [cocktails, setCocktails] = useState<Cocktail[]>([]);
  const [filteredCocktails, setFilteredCocktails] = useState<Cocktail[]>([]);
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setCocktails(cocktailsData);
    setFilteredCocktails(cocktailsData);
  }, []);

  const filterOptions = [
    { value: 'all', label: 'All' },
    { value: 'whiskey', label: 'Whiskey' },
    { value: 'vodka', label: 'Vodka' },
    { value: 'rum', label: 'Rum' },
    { value: 'gin', label: 'Gin' },
    { value: 'tequila', label: 'Tequila' },
  ];

  const handleFilterChange = (filter: string) => {
    setActiveFilter(filter);
    applyFilters(filter, searchQuery);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    applyFilters(activeFilter, query);
  };

  const applyFilters = (filter: string, query: string) => {
    let result = cocktails;

    if (filter !== 'all') {
      result = result.filter((cocktail) =>
        cocktail.baseSpirit.toLowerCase() === filter.toLowerCase()
      );
    }

    if (query) {
      result = result.filter(
        (cocktail) =>
          cocktail.name.toLowerCase().includes(query.toLowerCase()) ||
          cocktail.nameEn.toLowerCase().includes(query.toLowerCase()) ||
          cocktail.tags.some((tag) => tag.toLowerCase().includes(query.toLowerCase()))
      );
    }

    setFilteredCocktails(result);
  };

  return (
    <div className="min-h-screen bg-dark-900 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-serif text-white mb-8">Cocktail Recipes</h1>

        {/* Search and Filters */}
        <div className="mb-8">
          <SearchBar
            placeholder="Search cocktails..."
            onSearch={handleSearch}
            className="mb-6"
          />

          <div className="flex flex-wrap gap-3">
            {filterOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => handleFilterChange(option.value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeFilter === option.value
                    ? 'bg-gold-500 text-white'
                    : 'bg-dark-700 text-gray-300 hover:bg-dark-600'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Cocktail Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCocktails.map((cocktail, index) => (
            <motion.div
              key={cocktail.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <Link to={`/recipes/${cocktail.id}`}>
                <GlassCard className="h-full overflow-hidden">
                  <div
                    className="h-48 bg-cover bg-center"
                    style={{ backgroundImage: `url(${cocktail.image})` }}
                  />
                  <div className="p-4">
                    <h3 className="text-lg font-serif text-white mb-1">
                      {cocktail.name}
                    </h3>
                    <p className="text-sm text-gray-400 mb-2">{cocktail.nameEn}</p>
                    <div className="flex flex-wrap gap-2">
                      <span className="text-xs bg-dark-700 text-gray-300 px-2 py-1 rounded">
                        {cocktail.baseSpirit}
                      </span>
                      <span className="text-xs bg-dark-700 text-gray-300 px-2 py-1 rounded">
                        {cocktail.difficulty}
                      </span>
                    </div>
                  </div>
                </GlassCard>
              </Link>
            </motion.div>
          ))}
        </div>

        {filteredCocktails.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No cocktails found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Recipes;
```

- [ ] **Step 2: Create RecipeDetail page**

```tsx
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Users, BarChart2 } from 'react-feather';
import GlassCard from '../components/UI/GlassCard';
import GradientButton from '../components/UI/GradientButton';
import { Cocktail } from '../types/cocktail';
import cocktailsData from '../data/cocktails.json';

const RecipeDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [cocktail, setCocktail] = useState<Cocktail | null>(null);

  useEffect(() => {
    const found = cocktailsData.find((c) => c.id === id);
    setCocktail(found || null);
  }, [id]);

  if (!cocktail) {
    return (
      <div className="min-h-screen bg-dark-900 p-8">
        <div className="max-w-4xl mx-auto">
          <p className="text-white text-xl">Cocktail not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-900 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link
          to="/recipes"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Recipes
        </Link>

        {/* Hero Image */}
        <motion.div
          className="relative h-[50vh] rounded-2xl overflow-hidden mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${cocktail.image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <h1 className="text-4xl md:text-5xl font-serif text-white mb-2">
              {cocktail.name}
            </h1>
            <p className="text-xl text-gray-300">{cocktail.nameEn}</p>
          </div>
        </motion.div>

        {/* Quick Info */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <GlassCard className="text-center">
            <Clock className="mx-auto mb-2 text-gold-500" size={24} />
            <p className="text-sm text-gray-400">Difficulty</p>
            <p className="text-white font-medium capitalize">{cocktail.difficulty}</p>
          </GlassCard>
          <GlassCard className="text-center">
            <Users className="mx-auto mb-2 text-gold-500" size={24} />
            <p className="text-sm text-gray-400">Base Spirit</p>
            <p className="text-white font-medium capitalize">{cocktail.baseSpirit}</p>
          </GlassCard>
          <GlassCard className="text-center">
            <BarChart2 className="mx-auto mb-2 text-gold-500" size={24} />
            <p className="text-sm text-gray-400">Color</p>
            <p className="text-white font-medium capitalize">{cocktail.color}</p>
          </GlassCard>
        </div>

        {/* Ingredients */}
        <GlassCard className="mb-8">
          <h2 className="text-2xl font-serif text-white mb-4">Ingredients</h2>
          <ul className="space-y-3">
            {cocktail.ingredients.map((ingredient) => (
              <li
                key={ingredient.id}
                className="flex items-center justify-between py-2 border-b border-white/5 last:border-0"
              >
                <span className="text-gray-300">{ingredient.name}</span>
                <span className="text-gold-500 font-medium">
                  {ingredient.amount} {ingredient.unit}
                  {ingredient.optional && (
                    <span className="text-gray-500 text-sm ml-2">(optional)</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </GlassCard>

        {/* Instructions */}
        <GlassCard className="mb-8">
          <h2 className="text-2xl font-serif text-white mb-4">Instructions</h2>
          <ol className="space-y-4">
            {cocktail.instructions.map((step, index) => (
              <li key={index} className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 bg-gold-500 rounded-full flex items-center justify-center text-white font-bold">
                  {index + 1}
                </span>
                <p className="text-gray-300 pt-1">{step}</p>
              </li>
            ))}
          </ol>
        </GlassCard>

        {/* Variations */}
        {cocktail.variations.length > 0 && (
          <GlassCard className="mb-8">
            <h2 className="text-2xl font-serif text-white mb-4">Variations</h2>
            <div className="space-y-6">
              {cocktail.variations.map((variation, index) => (
                <div key={index} className="p-4 bg-dark-700 rounded-lg">
                  <h3 className="text-lg font-serif text-white mb-2">{variation.name}</h3>
                  <p className="text-gray-400 mb-3">{variation.description}</p>
                  <ul className="space-y-2">
                    {variation.ingredients.map((ingredient) => (
                      <li
                        key={ingredient.id}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="text-gray-300">{ingredient.name}</span>
                        <span className="text-gold-500">
                          {ingredient.amount} {ingredient.unit}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </GlassCard>
        )}

        {/* Actions */}
        <div className="flex gap-4">
          <GradientButton>
            <Link to="/measurement">Scale Recipe</Link>
          </GradientButton>
          <GradientButton className="bg-dark-700 hover:bg-dark-600">
            <Link to="/recommendation">Find Similar</Link>
          </GradientButton>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;
```

- [ ] **Step 3: Test recipe pages**

```bash
npm start
```

Expected: Recipe list shows all cocktails with filtering, detail page shows full recipe

- [ ] **Step 4: Commit**

```bash
git add src/pages/Recipes.tsx src/pages/RecipeDetail.tsx
git commit -m "feat: implement recipe database with filtering and detail view"
```

---

## Task 8: Measurement Assistant

**Covers:** S6.2

**Files:**
- Create: `src/pages/Measurement.tsx`
- Create: `src/utils/calculations.ts`

**Interfaces:**
- Consumes: Cocktail ingredient data
- Produces: Scaled ingredient measurements

- [ ] **Step 1: Create calculation utilities**

```typescript
// src/utils/calculations.ts
import { CocktailIngredient } from '../types/cocktail';

export function scaleIngredients(
  ingredients: CocktailIngredient[],
  baseAmount: number,
  baseUnit: string
): CocktailIngredient[] {
  const baseIngredient = ingredients.find((i) => !i.optional);
  if (!baseIngredient) return ingredients;

  const scaleFactor = baseAmount / baseIngredient.amount;

  return ingredients.map((ingredient) => ({
    ...ingredient,
    amount: Math.round(ingredient.amount * scaleFactor * 100) / 100,
    unit: baseUnit || ingredient.unit,
  }));
}

export function convertUnit(
  amount: number,
  fromUnit: string,
  toUnit: string
): number {
  const conversions: Record<string, Record<string, number>> = {
    ml: {
      oz: 0.033814,
      cl: 0.1,
      l: 0.001,
      cup: 0.00422675,
      tbsp: 0.067628,
      tsp: 0.202884,
    },
    oz: {
      ml: 29.5735,
      cl: 2.95735,
      l: 0.0295735,
      cup: 0.125,
      tbsp: 2,
      tsp: 6,
    },
  };

  if (fromUnit === toUnit) return amount;
  if (!conversions[fromUnit] || !conversions[fromUnit][toUnit]) {
    throw new Error(`Cannot convert from ${fromUnit} to ${toUnit}`);
  }

  return Math.round(amount * conversions[fromUnit][toUnit] * 100) / 100;
}

export function getHouseholdEquivalent(amountMl: number): string {
  if (amountMl <= 5) return `~1 tsp`;
  if (amountMl <= 15) return `~1 tbsp`;
  if (amountMl <= 30) return `~1 oz`;
  if (amountMl <= 60) return `~2 oz`;
  if (amountMl <= 120) return `~4 oz`;
  if (amountMl <= 240) return `~8 oz (1 cup)`;
  return `~${Math.round(amountMl / 240)} cups`;
}
```

- [ ] **Step 2: Create Measurement page**

```tsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/UI/GlassCard';
import GradientButton from '../components/UI/GradientButton';
import { Cocktail } from '../types/cocktail';
import cocktailsData from '../data/cocktails.json';
import { scaleIngredients, convertUnit, getHouseholdEquivalent } from '../utils/calculations';

const Measurement: React.FC = () => {
  const [selectedCocktail, setSelectedCocktail] = useState<Cocktail | null>(null);
  const [baseAmount, setBaseAmount] = useState<number>(60);
  const [baseUnit, setBaseUnit] = useState<string>('ml');
  const [scaledIngredients, setScaledIngredients] = useState<any[]>([]);

  const handleCocktailSelect = (cocktail: Cocktail) => {
    setSelectedCocktail(cocktail);
    const scaled = scaleIngredients(cocktail.ingredients, baseAmount, baseUnit);
    setScaledIngredients(scaled);
  };

  const handleAmountChange = (amount: number) => {
    setBaseAmount(amount);
    if (selectedCocktail) {
      const scaled = scaleIngredients(selectedCocktail.ingredients, amount, baseUnit);
      setScaledIngredients(scaled);
    }
  };

  const handleUnitChange = (unit: string) => {
    setBaseUnit(unit);
    if (selectedCocktail) {
      const scaled = scaleIngredients(selectedCocktail.ingredients, baseAmount, unit);
      setScaledIngredients(scaled);
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-serif text-white mb-8">Measurement Assistant</h1>

        {/* Cocktail Selection */}
        <GlassCard className="mb-8">
          <h2 className="text-2xl font-serif text-white mb-4">Select a Cocktail</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {cocktailsData.map((cocktail) => (
              <button
                key={cocktail.id}
                onClick={() => handleCocktailSelect(cocktail)}
                className={`p-3 rounded-lg text-left transition-colors ${
                  selectedCocktail?.id === cocktail.id
                    ? 'bg-gold-500 text-white'
                    : 'bg-dark-700 text-gray-300 hover:bg-dark-600'
                }`}
              >
                <p className="font-medium">{cocktail.name}</p>
                <p className="text-sm opacity-75">{cocktail.nameEn}</p>
              </button>
            ))}
          </div>
        </GlassCard>

        {/* Amount Input */}
        {selectedCocktail && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <GlassCard className="mb-8">
              <h2 className="text-2xl font-serif text-white mb-4">Set Base Amount</h2>
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <label className="block text-gray-400 mb-2">Amount</label>
                  <input
                    type="number"
                    value={baseAmount}
                    onChange={(e) => handleAmountChange(Number(e.target.value))}
                    className="w-full bg-dark-700 border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-gold-500"
                    min="1"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-gray-400 mb-2">Unit</label>
                  <select
                    value={baseUnit}
                    onChange={(e) => handleUnitChange(e.target.value)}
                    className="w-full bg-dark-700 border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-gold-500"
                  >
                    <option value="ml">Milliliters (ml)</option>
                    <option value="oz">Ounces (oz)</option>
                    <option value="cl">Centiliters (cl)</option>
                    <option value="cup">Cups</option>
                  </select>
                </div>
              </div>
            </GlassCard>

            {/* Scaled Ingredients */}
            <GlassCard>
              <h2 className="text-2xl font-serif text-white mb-4">Scaled Ingredients</h2>
              <div className="space-y-4">
                {scaledIngredients.map((ingredient, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between py-3 border-b border-white/5 last:border-0"
                  >
                    <div>
                      <p className="text-white">{ingredient.name}</p>
                      <p className="text-sm text-gray-400">
                        {getHouseholdEquivalent(
                          ingredient.unit === 'ml'
                            ? ingredient.amount
                            : convertUnit(ingredient.amount, ingredient.unit, 'ml')
                        )}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-gold-500 font-medium">
                        {ingredient.amount} {ingredient.unit}
                      </p>
                      {ingredient.optional && (
                        <p className="text-xs text-gray-500">Optional</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-white/10">
                <p className="text-gray-400 text-sm">
                  Tip: If you don't have a {baseUnit} measuring tool, use the household
                  equivalents shown above.
                </p>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Measurement;
```

- [ ] **Step 3: Test measurement assistant**

```bash
npm start
```

Expected: Can select cocktail, adjust base amount, see scaled ingredients with household equivalents

- [ ] **Step 4: Commit**

```bash
git add src/pages/Measurement.tsx src/utils/calculations.ts
git commit -m "feat: implement measurement assistant with unit conversion"
```

---

## Task 9: My Bar Inventory

**Covers:** S6.3

**Files:**
- Create: `src/pages/Bar.tsx`

**Interfaces:**
- Consumes: BarContext, ingredient data
- Produces: Inventory management interface

- [ ] **Step 1: Create Bar page**

```tsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Edit2, Search } from 'react-feather';
import GlassCard from '../components/UI/GlassCard';
import GradientButton from '../components/UI/GradientButton';
import SearchBar from '../components/UI/SearchBar';
import { useBar } from '../context/BarContext';
import { Ingredient } from '../types/ingredient';
import ingredientsData from '../data/ingredients.json';

const Bar: React.FC = () => {
  const { inventory, addToInventory, removeFromInventory, updateInventoryItem } = useBar();
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIngredient, setSelectedIngredient] = useState<Ingredient | null>(null);
  const [formData, setFormData] = useState({
    brand: '',
    quantity: 0,
    unit: 'ml',
  });

  const filteredInventory = inventory.filter((item) => {
    const ingredient = ingredientsData.find((i) => i.id === item.ingredientId);
    return ingredient?.name.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const handleAddItem = () => {
    if (!selectedIngredient) return;

    addToInventory({
      ingredientId: selectedIngredient.id,
      brand: formData.brand,
      quantity: formData.quantity,
      unit: formData.unit,
      purchaseDate: new Date().toISOString(),
    });

    setShowAddForm(false);
    setSelectedIngredient(null);
    setFormData({ brand: '', quantity: 0, unit: 'ml' });
  };

  const handleDeleteItem = (id: string) => {
    removeFromInventory(id);
  };

  return (
    <div className="min-h-screen bg-dark-900 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-serif text-white">My Bar</h1>
          <GradientButton onClick={() => setShowAddForm(true)}>
            <Plus size={20} className="mr-2" />
            Add Ingredient
          </GradientButton>
        </div>

        {/* Search */}
        <SearchBar
          placeholder="Search your inventory..."
          onSearch={setSearchQuery}
          className="mb-8"
        />

        {/* Add Form */}
        <AnimatePresence>
          {showAddForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-8"
            >
              <GlassCard>
                <h2 className="text-2xl font-serif text-white mb-4">Add to Inventory</h2>
                
                {/* Ingredient Selection */}
                <div className="mb-4">
                  <label className="block text-gray-400 mb-2">Ingredient</label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-h-48 overflow-y-auto">
                    {ingredientsData.map((ingredient) => (
                      <button
                        key={ingredient.id}
                        onClick={() => setSelectedIngredient(ingredient)}
                        className={`p-2 rounded-lg text-left text-sm transition-colors ${
                          selectedIngredient?.id === ingredient.id
                            ? 'bg-gold-500 text-white'
                            : 'bg-dark-700 text-gray-300 hover:bg-dark-600'
                        }`}
                      >
                        {ingredient.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Form Fields */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="block text-gray-400 mb-2">Brand</label>
                    <input
                      type="text"
                      value={formData.brand}
                      onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                      className="w-full bg-dark-700 border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-gold-500"
                      placeholder="e.g., Jack Daniel's"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 mb-2">Quantity</label>
                    <input
                      type="number"
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: Number(e.target.value) })}
                      className="w-full bg-dark-700 border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-gold-500"
                      min="0"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 mb-2">Unit</label>
                    <select
                      value={formData.unit}
                      onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                      className="w-full bg-dark-700 border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-gold-500"
                    >
                      <option value="ml">Milliliters (ml)</option>
                      <option value="oz">Ounces (oz)</option>
                      <option value="l">Liters (l)</option>
                      <option value="bottle">Bottles</option>
                    </select>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-4">
                  <GradientButton onClick={handleAddItem}>
                    Add to Bar
                  </GradientButton>
                  <button
                    onClick={() => setShowAddForm(false)}
                    className="px-6 py-3 text-gray-400 hover:text-white transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </GlassCard>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Inventory List */}
        <div className="space-y-4">
          {filteredInventory.length === 0 ? (
            <GlassCard className="text-center py-12">
              <p className="text-gray-400 text-lg">
                {inventory.length === 0
                  ? 'Your bar is empty. Add some ingredients to get started!'
                  : 'No ingredients match your search.'}
              </p>
            </GlassCard>
          ) : (
            filteredInventory.map((item) => {
              const ingredient = ingredientsData.find((i) => i.id === item.ingredientId);
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <GlassCard>
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-serif text-white">
                          {ingredient?.name || 'Unknown Ingredient'}
                        </h3>
                        <p className="text-gray-400">{item.brand}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-gold-500 font-medium">
                            {item.quantity} {item.unit}
                          </p>
                          <p className="text-sm text-gray-500">
                            Added: {new Date(item.purchaseDate).toLocaleDateString()}
                          </p>
                        </div>
                        <button
                          onClick={() => handleDeleteItem(item.id)}
                          className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default Bar;
```

- [ ] **Step 2: Test bar inventory**

```bash
npm start
```

Expected: Can add, search, and delete ingredients from inventory

- [ ] **Step 3: Commit**

```bash
git add src/pages/Bar.tsx
git commit -m "feat: implement bar inventory management"
```

---

## Task 10: Ingredient Encyclopedia

**Covers:** S6.4

**Files:**
- Create: `src/pages/Ingredients.tsx`
- Create: `src/pages/IngredientDetail.tsx`

**Interfaces:**
- Consumes: Ingredient data
- Produces: Browsable ingredient encyclopedia

- [ ] **Step 1: Create Ingredients page**

```tsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import GlassCard from '../components/UI/GlassCard';
import SearchBar from '../components/UI/SearchBar';
import { Ingredient } from '../types/ingredient';
import ingredientsData from '../data/ingredients.json';

const Ingredients: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { value: 'all', label: 'All' },
    { value: 'whiskey', label: 'Whiskey' },
    { value: 'vodka', label: 'Vodka' },
    { value: 'rum', label: 'Rum' },
    { value: 'gin', label: 'Gin' },
    { value: 'tequila', label: 'Tequila' },
    { value: 'mixer', label: 'Mixers' },
    { value: 'bitter', label: 'Bitters' },
  ];

  const filteredIngredients = ingredientsData.filter((ingredient) => {
    const matchesSearch =
      ingredient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ingredient.nameEn.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      activeCategory === 'all' || ingredient.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-dark-900 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-serif text-white mb-8">Ingredient Encyclopedia</h1>

        {/* Search and Filters */}
        <div className="mb-8">
          <SearchBar
            placeholder="Search ingredients..."
            onSearch={setSearchQuery}
            className="mb-6"
          />

          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => setActiveCategory(category.value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeCategory === category.value
                    ? 'bg-gold-500 text-white'
                    : 'bg-dark-700 text-gray-300 hover:bg-dark-600'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Ingredients Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredIngredients.map((ingredient, index) => (
            <motion.div
              key={ingredient.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <Link to={`/ingredients/${ingredient.id}`}>
                <GlassCard className="h-full overflow-hidden">
                  <div
                    className="h-48 bg-cover bg-center"
                    style={{ backgroundImage: `url(${ingredient.image})` }}
                  />
                  <div className="p-4">
                    <h3 className="text-lg font-serif text-white mb-1">
                      {ingredient.name}
                    </h3>
                    <p className="text-sm text-gray-400 mb-2">{ingredient.nameEn}</p>
                    <div className="flex flex-wrap gap-2">
                      {ingredient.flavor.slice(0, 3).map((flavor) => (
                        <span
                          key={flavor}
                          className="text-xs bg-dark-700 text-gray-300 px-2 py-1 rounded"
                        >
                          {flavor}
                        </span>
                      ))}
                    </div>
                  </div>
                </GlassCard>
              </Link>
            </motion.div>
          ))}
        </div>

        {filteredIngredients.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No ingredients found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Ingredients;
```

- [ ] **Step 2: Create IngredientDetail page**

```tsx
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Droplets, Package, BookOpen } from 'react-feather';
import GlassCard from '../components/UI/GlassCard';
import { Ingredient } from '../types/ingredient';
import ingredientsData from '../data/ingredients.json';
import cocktailsData from '../data/cocktails.json';

const IngredientDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [ingredient, setIngredient] = useState<Ingredient | null>(null);

  useEffect(() => {
    const found = ingredientsData.find((i) => i.id === id);
    setIngredient(found || null);
  }, [id]);

  if (!ingredient) {
    return (
      <div className="min-h-screen bg-dark-900 p-8">
        <div className="max-w-4xl mx-auto">
          <p className="text-white text-xl">Ingredient not found</p>
        </div>
      </div>
    );
  }

  const relatedCocktails = cocktailsData.filter((cocktail) =>
    ingredient.cocktails.includes(cocktail.id)
  );

  const pairedIngredients = ingredientsData.filter((i) =>
    ingredient.pairsWith.includes(i.id)
  );

  return (
    <div className="min-h-screen bg-dark-900 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link
          to="/ingredients"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Ingredients
        </Link>

        {/* Hero Image */}
        <motion.div
          className="relative h-[40vh] rounded-2xl overflow-hidden mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${ingredient.image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <h1 className="text-4xl md:text-5xl font-serif text-white mb-2">
              {ingredient.name}
            </h1>
            <p className="text-xl text-gray-300">{ingredient.nameEn}</p>
          </div>
        </motion.div>

        {/* Quick Info */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <GlassCard className="text-center">
            <Droplets className="mx-auto mb-2 text-gold-500" size={24} />
            <p className="text-sm text-gray-400">Category</p>
            <p className="text-white font-medium capitalize">{ingredient.category}</p>
          </GlassCard>
          <GlassCard className="text-center">
            <Package className="mx-auto mb-2 text-gold-500" size={24} />
            <p className="text-sm text-gray-400">Storage</p>
            <p className="text-white font-medium text-sm">{ingredient.storageTips}</p>
          </GlassCard>
          <GlassCard className="text-center">
            <BookOpen className="mx-auto mb-2 text-gold-500" size={24} />
            <p className="text-sm text-gray-400">Used In</p>
            <p className="text-white font-medium">{ingredient.cocktails.length} cocktails</p>
          </GlassCard>
        </div>

        {/* Description */}
        <GlassCard className="mb-8">
          <h2 className="text-2xl font-serif text-white mb-4">About</h2>
          <p className="text-gray-300">{ingredient.description}</p>
        </GlassCard>

        {/* Flavor Profile */}
        <GlassCard className="mb-8">
          <h2 className="text-2xl font-serif text-white mb-4">Flavor Profile</h2>
          <div className="flex flex-wrap gap-3">
            {ingredient.flavor.map((flavor) => (
              <span
                key={flavor}
                className="px-4 py-2 bg-dark-700 text-gold-500 rounded-lg capitalize"
              >
                {flavor}
              </span>
            ))}
          </div>
        </GlassCard>

        {/* Pairs With */}
        {pairedIngredients.length > 0 && (
          <GlassCard className="mb-8">
            <h2 className="text-2xl font-serif text-white mb-4">Pairs Well With</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {pairedIngredients.map((paired) => (
                <Link
                  key={paired.id}
                  to={`/ingredients/${paired.id}`}
                  className="flex items-center gap-3 p-3 bg-dark-700 rounded-lg hover:bg-dark-600 transition-colors"
                >
                  <div
                    className="w-12 h-12 bg-cover bg-center rounded-lg"
                    style={{ backgroundImage: `url(${paired.image})` }}
                  />
                  <div>
                    <p className="text-white font-medium">{paired.name}</p>
                    <p className="text-sm text-gray-400">{paired.nameEn}</p>
                  </div>
                </Link>
              ))}
            </div>
          </GlassCard>
        )}

        {/* Related Cocktails */}
        {relatedCocktails.length > 0 && (
          <GlassCard className="mb-8">
            <h2 className="text-2xl font-serif text-white mb-4">Classic Cocktails</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {relatedCocktails.map((cocktail) => (
                <Link
                  key={cocktail.id}
                  to={`/recipes/${cocktail.id}`}
                  className="flex items-center gap-4 p-4 bg-dark-700 rounded-lg hover:bg-dark-600 transition-colors"
                >
                  <div
                    className="w-16 h-16 bg-cover bg-center rounded-lg"
                    style={{ backgroundImage: `url(${cocktail.image})` }}
                  />
                  <div>
                    <p className="text-white font-serif">{cocktail.name}</p>
                    <p className="text-sm text-gray-400">{cocktail.nameEn}</p>
                  </div>
                </Link>
              ))}
            </div>
          </GlassCard>
        )}

        {/* Substitutes */}
        {ingredient.substitutes.length > 0 && (
          <GlassCard>
            <h2 className="text-2xl font-serif text-white mb-4">Substitutes</h2>
            <ul className="space-y-2">
              {ingredient.substitutes.map((substitute) => {
                const subIngredient = ingredientsData.find((i) => i.id === substitute);
                return subIngredient ? (
                  <li key={substitute}>
                    <Link
                      to={`/ingredients/${substitute}`}
                      className="text-gold-500 hover:text-gold-400 transition-colors"
                    >
                      {subIngredient.name} ({subIngredient.nameEn})
                    </Link>
                  </li>
                ) : null;
              })}
            </ul>
          </GlassCard>
        )}
      </div>
    </div>
  );
};

export default IngredientDetail;
```

- [ ] **Step 3: Test ingredient pages**

```bash
npm start
```

Expected: Can browse ingredients, view details with flavor profile, pairings, and related cocktails

- [ ] **Step 4: Commit**

```bash
git add src/pages/Ingredients.tsx src/pages/IngredientDetail.tsx
git commit -m "feat: implement ingredient encyclopedia with detail view"
```

---

## Task 11: Cocktail Archives

**Covers:** S6.5

**Files:**
- Create: `src/pages/Archives.tsx`

**Interfaces:**
- Consumes: ArchiveContext, cocktail data
- Produces: Cocktail record management

- [ ] **Step 1: Create Archives page**

```tsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Star, Calendar } from 'react-feather';
import GlassCard from '../components/UI/GlassCard';
import GradientButton from '../components/UI/GradientButton';
import RatingStars from '../components/UI/RatingStars';
import { useArchive } from '../context/ArchiveContext';
import { Cocktail } from '../types/cocktail';
import cocktailsData from '../data/cocktails.json';

const Archives: React.FC = () => {
  const { records, addRecord, removeRecord } = useArchive();
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedCocktail, setSelectedCocktail] = useState<Cocktail | null>(null);
  const [rating, setRating] = useState(0);
  const [notes, setNotes] = useState('');

  const handleAddRecord = () => {
    if (!selectedCocktail) return;

    addRecord({
      cocktailId: selectedCocktail.id,
      rating,
      notes,
      date: new Date().toISOString(),
      ingredients: selectedCocktail.ingredients.map((i) => ({
        id: i.id,
        amount: i.amount,
        unit: i.unit,
      })),
    });

    setShowAddForm(false);
    setSelectedCocktail(null);
    setRating(0);
    setNotes('');
  };

  const sortedRecords = [...records].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="min-h-screen bg-dark-900 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-serif text-white">Cocktail Archives</h1>
          <GradientButton onClick={() => setShowAddForm(true)}>
            <Plus size={20} className="mr-2" />
            Add Record
          </GradientButton>
        </div>

        {/* Add Form */}
        <AnimatePresence>
          {showAddForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-8"
            >
              <GlassCard>
                <h2 className="text-2xl font-serif text-white mb-4">Record a Cocktail</h2>
                
                {/* Cocktail Selection */}
                <div className="mb-4">
                  <label className="block text-gray-400 mb-2">Select Cocktail</label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-h-48 overflow-y-auto">
                    {cocktailsData.map((cocktail) => (
                      <button
                        key={cocktail.id}
                        onClick={() => setSelectedCocktail(cocktail)}
                        className={`p-2 rounded-lg text-left text-sm transition-colors ${
                          selectedCocktail?.id === cocktail.id
                            ? 'bg-gold-500 text-white'
                            : 'bg-dark-700 text-gray-300 hover:bg-dark-600'
                        }`}
                      >
                        {cocktail.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Rating */}
                <div className="mb-4">
                  <label className="block text-gray-400 mb-2">Rating</label>
                  <RatingStars
                    rating={rating}
                    onRatingChange={setRating}
                    size={32}
                  />
                </div>

                {/* Notes */}
                <div className="mb-4">
                  <label className="block text-gray-400 mb-2">Notes</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-dark-700 border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-gold-500 h-24 resize-none"
                    placeholder="How was it? Any adjustments?"
                  />
                </div>

                {/* Actions */}
                <div className="flex gap-4">
                  <GradientButton onClick={handleAddRecord}>
                    Save Record
                  </GradientButton>
                  <button
                    onClick={() => setShowAddForm(false)}
                    className="px-6 py-3 text-gray-400 hover:text-white transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </GlassCard>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Records List */}
        <div className="space-y-4">
          {sortedRecords.length === 0 ? (
            <GlassCard className="text-center py-12">
              <p className="text-gray-400 text-lg">
                No records yet. Start mixing and record your creations!
              </p>
            </GlassCard>
          ) : (
            sortedRecords.map((record) => {
              const cocktail = cocktailsData.find((c) => c.id === record.cocktailId);
              return (
                <motion.div
                  key={record.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <GlassCard>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div
                          className="w-16 h-16 bg-cover bg-center rounded-lg flex-shrink-0"
                          style={{ backgroundImage: `url(${cocktail?.image})` }}
                        />
                        <div>
                          <h3 className="text-lg font-serif text-white">
                            {cocktail?.name || 'Unknown Cocktail'}
                          </h3>
                          <p className="text-sm text-gray-400 mb-2">{cocktail?.nameEn}</p>
                          <RatingStars rating={record.rating} readonly size={16} />
                          {record.notes && (
                            <p className="text-gray-300 mt-2">{record.notes}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="flex items-center gap-1 text-gray-400">
                            <Calendar size={14} />
                            <span className="text-sm">
                              {new Date(record.date).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => removeRecord(record.id)}
                          className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default Archives;
```

- [ ] **Step 2: Test archives**

```bash
npm start
```

Expected: Can add cocktail records with ratings and notes, view and delete records

- [ ] **Step 3: Commit**

```bash
git add src/pages/Archives.tsx
git commit -m "feat: implement cocktail archives with rating and notes"
```

---

## Task 12: AI Service Integration

**Covers:** S11

**Files:**
- Create: `src/services/aiService.ts`

**Interfaces:**
- Produces: AI-powered recommendation functionality

- [ ] **Step 1: Create AI service**

```typescript
// src/services/aiService.ts
const API_KEY = 'sk-c6hcad11kxv4itgdugs48e1szzjimjzvkbvn783ljr69fy93';
const API_ENDPOINT = 'https://api.mimo.com/v1/chat/completions';

interface AIResponse {
  choices: {
    message: {
      content: string;
    };
  }[];
}

export async function getAIRecommendation(
  prompt: string,
  context: string
): Promise<string> {
  try {
    const response = await fetch(API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: 'mimo-v2.5-pro',
        messages: [
          {
            role: 'system',
            content: `You are a professional bartender and cocktail expert. Based on the user's preferences and context, recommend cocktails. Provide recommendations in JSON format with the following structure: { "recommendations": [{ "name": "Cocktail Name", "reason": "Why this matches", "confidence": 0.9 }] }`,
          },
          {
            role: 'user',
            content: `Context: ${context}\n\nUser request: ${prompt}`,
          },
        ],
        temperature: 0.7,
        max_tokens: 500,
      }),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data: AIResponse = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    console.error('AI recommendation error:', error);
    throw error;
  }
}

export async function getMoodBasedRecommendation(mood: string): Promise<string> {
  const context = 'User is looking for a cocktail based on their current mood.';
  return getAIRecommendation(`I'm feeling ${mood}. What cocktail should I make?`, context);
}

export async function getKeywordBasedRecommendation(keywords: string[]): Promise<string> {
  const context = 'User wants a cocktail matching specific flavor profiles.';
  return getAIRecommendation(
    `I want a cocktail that is ${keywords.join(', ')}. What do you recommend?`,
    context
  );
}

export async function getSceneBasedRecommendation(scene: string): Promise<string> {
  const context = 'User needs a cocktail for a specific occasion or scene.';
  return getAIRecommendation(
    `I need a cocktail for ${scene}. What's appropriate?`,
    context
  );
}
```

- [ ] **Step 2: Test AI service**

Create a simple test to verify API connectivity:
```typescript
// Test in browser console
import { getMoodBasedRecommendation } from './services/aiService';
getMoodBasedRecommendation('relaxed').then(console.log);
```

- [ ] **Step 3: Commit**

```bash
git add src/services/aiService.ts
git commit -m "feat: add AI service for cocktail recommendations"
```

---

## Task 13: Recommendation Page

**Covers:** S6.7

**Files:**
- Create: `src/pages/Recommendation.tsx`

**Interfaces:**
- Consumes: AI service, cocktail data, bar context
- Produces: Multiple recommendation methods

- [ ] **Step 1: Create Recommendation page**

```tsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shuffle, Sparkles, Search, MapPin } from 'react-feather';
import GlassCard from '../components/UI/GlassCard';
import GradientButton from '../components/UI/GradientButton';
import { useBar } from '../context/BarContext';
import { getMoodBasedRecommendation, getKeywordBasedRecommendation, getSceneBasedRecommendation } from '../services/aiService';
import cocktailsData from '../data/cocktails.json';
import { Link } from 'react-router-dom';

const Recommendation: React.FC = () => {
  const { inventory } = useBar();
  const [mood, setMood] = useState('');
  const [selectedKeywords, setSelectedKeywords] = useState<string[]>([]);
  const [scene, setScene] = useState('');
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'mood' | 'keyword' | 'random' | 'ingredient' | 'scene'>('mood');

  const keywords = [
    'refreshing', 'strong', 'sweet', 'sour', 'bitter',
    'fruity', 'creamy', 'spicy', 'herbal', 'smoky'
  ];

  const scenes = [
    'date night', 'house party', 'casual drinks',
    'celebration', 'relaxation', 'summer afternoon'
  ];

  const handleMoodRecommendation = async () => {
    if (!mood.trim()) return;
    setLoading(true);
    try {
      const response = await getMoodBasedRecommendation(mood);
      const parsed = JSON.parse(response);
      setRecommendations(parsed.recommendations);
    } catch (error) {
      console.error('Failed to get recommendation:', error);
      // Fallback to random recommendation
      const random = cocktailsData.sort(() => 0.5 - Math.random()).slice(0, 3);
      setRecommendations(random.map((c) => ({ name: c.name, reason: 'Random pick', confidence: 0.5 })));
    }
    setLoading(false);
  };

  const handleKeywordRecommendation = async () => {
    if (selectedKeywords.length === 0) return;
    setLoading(true);
    try {
      const response = await getKeywordBasedRecommendation(selectedKeywords);
      const parsed = JSON.parse(response);
      setRecommendations(parsed.recommendations);
    } catch (error) {
      console.error('Failed to get recommendation:', error);
      const random = cocktailsData.sort(() => 0.5 - Math.random()).slice(0, 3);
      setRecommendations(random.map((c) => ({ name: c.name, reason: 'Random pick', confidence: 0.5 })));
    }
    setLoading(false);
  };

  const handleSceneRecommendation = async () => {
    if (!scene) return;
    setLoading(true);
    try {
      const response = await getSceneBasedRecommendation(scene);
      const parsed = JSON.parse(response);
      setRecommendations(parsed.recommendations);
    } catch (error) {
      console.error('Failed to get recommendation:', error);
      const random = cocktailsData.sort(() => 0.5 - Math.random()).slice(0, 3);
      setRecommendations(random.map((c) => ({ name: c.name, reason: 'Random pick', confidence: 0.5 })));
    }
    setLoading(false);
  };

  const handleRandomRecommendation = () => {
    const random = cocktailsData.sort(() => 0.5 - Math.random()).slice(0, 3);
    setRecommendations(random.map((c) => ({ name: c.name, reason: 'Random pick', confidence: 0.5 })));
  };

  const handleIngredientRecommendation = () => {
    const inventoryIngredients = inventory.map((item) => item.ingredientId);
    const possible = cocktailsData.filter((cocktail) =>
      cocktail.ingredients.every((i) => inventoryIngredients.includes(i.id))
    );
    const recommended = possible.length > 0
      ? possible.slice(0, 3)
      : cocktailsData.sort(() => 0.5 - Math.random()).slice(0, 3);
    setRecommendations(
      recommended.map((c) => ({
        name: c.name,
        reason: possible.length > 0 ? 'You have all ingredients!' : 'Missing some ingredients',
        confidence: possible.length > 0 ? 0.9 : 0.3,
      }))
    );
  };

  const toggleKeyword = (keyword: string) => {
    setSelectedKeywords((prev) =>
      prev.includes(keyword) ? prev.filter((k) => k !== keyword) : [...prev, keyword]
    );
  };

  const tabs = [
    { id: 'mood', label: 'Mood', icon: Sparkles },
    { id: 'keyword', label: 'Keywords', icon: Search },
    { id: 'random', label: 'Random', icon: Shuffle },
    { id: 'ingredient', label: 'My Bar', icon: MapPin },
    { id: 'scene', label: 'Scene', icon: MapPin },
  ];

  return (
    <div className="min-h-screen bg-dark-900 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-serif text-white mb-8">Today's Recommendation</h1>

        {/* Tabs */}
        <div className="flex flex-wrap gap-3 mb-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-gold-500 text-white'
                    : 'bg-dark-700 text-gray-300 hover:bg-dark-600'
                }`}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <GlassCard className="mb-8">
          {activeTab === 'mood' && (
            <div>
              <h2 className="text-2xl font-serif text-white mb-4">How are you feeling?</h2>
              <input
                type="text"
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                className="w-full bg-dark-700 border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-gold-500 mb-4"
                placeholder="e.g., relaxed, energetic, romantic..."
              />
              <GradientButton onClick={handleMoodRecommendation} disabled={loading}>
                {loading ? 'Thinking...' : 'Get Recommendation'}
              </GradientButton>
            </div>
          )}

          {activeTab === 'keyword' && (
            <div>
              <h2 className="text-2xl font-serif text-white mb-4">Select Flavor Profiles</h2>
              <div className="flex flex-wrap gap-3 mb-4">
                {keywords.map((keyword) => (
                  <button
                    key={keyword}
                    onClick={() => toggleKeyword(keyword)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      selectedKeywords.includes(keyword)
                        ? 'bg-gold-500 text-white'
                        : 'bg-dark-700 text-gray-300 hover:bg-dark-600'
                    }`}
                  >
                    {keyword}
                  </button>
                ))}
              </div>
              <GradientButton onClick={handleKeywordRecommendation} disabled={loading}>
                {loading ? 'Thinking...' : 'Get Recommendation'}
              </GradientButton>
            </div>
          )}

          {activeTab === 'random' && (
            <div className="text-center">
              <h2 className="text-2xl font-serif text-white mb-4">Feeling Lucky?</h2>
              <p className="text-gray-400 mb-6">Let us pick a random cocktail for you</p>
              <GradientButton onClick={handleRandomRecommendation}>
                <Shuffle size={20} className="mr-2" />
                Random Pick
              </GradientButton>
            </div>
          )}

          {activeTab === 'ingredient' && (
            <div>
              <h2 className="text-2xl font-serif text-white mb-4">Based on Your Bar</h2>
              <p className="text-gray-400 mb-4">
                {inventory.length === 0
                  ? 'Your bar is empty. Add some ingredients first!'
                  : `You have ${inventory.length} ingredients in your bar.`}
              </p>
              <GradientButton onClick={handleIngredientRecommendation} disabled={inventory.length === 0}>
                Find Cocktails I Can Make
              </GradientButton>
            </div>
          )}

          {activeTab === 'scene' && (
            <div>
              <h2 className="text-2xl font-serif text-white mb-4">What's the Occasion?</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
                {scenes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setScene(s)}
                    className={`p-3 rounded-lg text-left transition-colors ${
                      scene === s
                        ? 'bg-gold-500 text-white'
                        : 'bg-dark-700 text-gray-300 hover:bg-dark-600'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <GradientButton onClick={handleSceneRecommendation} disabled={!scene}>
                {loading ? 'Thinking...' : 'Get Recommendation'}
              </GradientButton>
            </div>
          )}
        </GlassCard>

        {/* Recommendations */}
        {recommendations.length > 0 && (
          <div>
            <h2 className="text-2xl font-serif text-white mb-4">Recommendations</h2>
            <div className="space-y-4">
              {recommendations.map((rec, index) => {
                const cocktail = cocktailsData.find((c) => c.name === rec.name);
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <GlassCard>
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-lg font-serif text-white">{rec.name}</h3>
                          <p className="text-gray-400">{rec.reason}</p>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <p className="text-gold-500 font-medium">
                              {Math.round(rec.confidence * 100)}% match
                            </p>
                          </div>
                          {cocktail && (
                            <Link
                              to={`/recipes/${cocktail.id}`}
                              className="px-4 py-2 bg-dark-700 text-white rounded-lg hover:bg-dark-600 transition-colors"
                            >
                              View Recipe
                            </Link>
                          )}
                        </div>
                      </div>
                    </GlassCard>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Recommendation;
```

- [ ] **Step 2: Test recommendation page**

```bash
npm start
```

Expected: All recommendation methods work (mood, keywords, random, ingredients, scene)

- [ ] **Step 3: Commit**

```bash
git add src/pages/Recommendation.tsx
git commit -m "feat: implement recommendation page with multiple methods"
```

---

## Task 14: Cocktail Yearbook

**Covers:** S6.6

**Files:**
- Create: `src/pages/Yearbook.tsx`

**Interfaces:**
- Consumes: ArchiveContext
- Produces: Annual statistics and timeline

- [ ] **Step 1: Create Yearbook page**

```tsx
import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Calendar, TrendingUp, Award, BarChart2 } from 'react-feather';
import GlassCard from '../components/UI/GlassCard';
import { useArchive } from '../context/ArchiveContext';
import cocktailsData from '../data/cocktails.json';

const Yearbook: React.FC = () => {
  const { records } = useArchive();

  const currentYear = new Date().getFullYear();
  const yearRecords = records.filter(
    (r) => new Date(r.date).getFullYear() === currentYear
  );

  const stats = useMemo(() => {
    if (yearRecords.length === 0) {
      return {
        totalCocktails: 0,
        uniqueCocktails: 0,
        favoriteCocktail: null,
        averageRating: 0,
        monthlyData: [],
        topCocktails: [],
        tastePreferences: {},
      };
    }

    // Total cocktails
    const totalCocktails = yearRecords.length;

    // Unique cocktails
    const uniqueCocktails = new Set(yearRecords.map((r) => r.cocktailId)).size;

    // Favorite cocktail
    const cocktailCounts: Record<string, number> = {};
    yearRecords.forEach((r) => {
      cocktailCounts[r.cocktailId] = (cocktailCounts[r.cocktailId] || 0) + 1;
    });
    const favoriteCocktailId = Object.entries(cocktailCounts).sort(
      ([, a], [, b]) => b - a
    )[0]?.[0];
    const favoriteCocktail = cocktailsData.find((c) => c.id === favoriteCocktailId);

    // Average rating
    const averageRating =
      yearRecords.reduce((sum, r) => sum + r.rating, 0) / yearRecords.length;

    // Monthly data
    const monthlyData: { month: string; count: number }[] = [];
    for (let i = 0; i < 12; i++) {
      const month = new Date(currentYear, i).toLocaleString('default', { month: 'short' });
      const count = yearRecords.filter(
        (r) => new Date(r.date).getMonth() === i
      ).length;
      monthlyData.push({ month, count });
    }

    // Top cocktails
    const topCocktails = Object.entries(cocktailCounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([id, count]) => {
        const cocktail = cocktailsData.find((c) => c.id === id);
        return { name: cocktail?.name || 'Unknown', count };
      });

    // Taste preferences
    const tasteCounts: Record<string, number> = {};
    yearRecords.forEach((r) => {
      const cocktail = cocktailsData.find((c) => c.id === r.cocktailId);
      cocktail?.taste.forEach((t) => {
        tasteCounts[t] = (tasteCounts[t] || 0) + 1;
      });
    });

    return {
      totalCocktails,
      uniqueCocktails,
      favoriteCocktail,
      averageRating,
      monthlyData,
      topCocktails,
      tastePreferences: tasteCounts,
    };
  }, [yearRecords]);

  const achievements = [
    {
      id: 'first',
      name: 'First Sip',
      description: 'Made your first cocktail',
      unlocked: stats.totalCocktails >= 1,
    },
    {
      id: 'ten',
      name: 'Getting Started',
      description: 'Made 10 cocktails',
      unlocked: stats.totalCocktails >= 10,
    },
    {
      id: 'fifty',
      name: 'Mixologist',
      description: 'Made 50 cocktails',
      unlocked: stats.totalCocktails >= 50,
    },
    {
      id: 'variety',
      name: 'Explorer',
      description: 'Tried 10 different cocktails',
      unlocked: stats.uniqueCocktails >= 10,
    },
    {
      id: 'rated',
      name: 'Critic',
      description: 'Rated 20 cocktails',
      unlocked: yearRecords.filter((r) => r.rating > 0).length >= 20,
    },
  ];

  return (
    <div className="min-h-screen bg-dark-900 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-serif text-white mb-2">
          {currentYear} Cocktail Yearbook
        </h1>
        <p className="text-gray-400 mb-8">Your year in mixology</p>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <GlassCard className="text-center">
            <BarChart2 className="mx-auto mb-2 text-gold-500" size={24} />
            <p className="text-3xl font-bold text-white">{stats.totalCocktails}</p>
            <p className="text-sm text-gray-400">Total Cocktails</p>
          </GlassCard>
          <GlassCard className="text-center">
            <TrendingUp className="mx-auto mb-2 text-gold-500" size={24} />
            <p className="text-3xl font-bold text-white">{stats.uniqueCocktails}</p>
            <p className="text-sm text-gray-400">Unique Recipes</p>
          </GlassCard>
          <GlassCard className="text-center">
            <Award className="mx-auto mb-2 text-gold-500" size={24} />
            <p className="text-3xl font-bold text-white">
              {stats.averageRating.toFixed(1)}
            </p>
            <p className="text-sm text-gray-400">Avg Rating</p>
          </GlassCard>
          <GlassCard className="text-center">
            <Calendar className="mx-auto mb-2 text-gold-500" size={24} />
            <p className="text-lg font-bold text-white">
              {stats.favoriteCocktail?.name || '-'}
            </p>
            <p className="text-sm text-gray-400">Favorite</p>
          </GlassCard>
        </div>

        {/* Monthly Timeline */}
        <GlassCard className="mb-8">
          <h2 className="text-2xl font-serif text-white mb-4">Monthly Activity</h2>
          <div className="h-48 flex items-end justify-between gap-2">
            {stats.monthlyData.map((data, index) => (
              <div key={data.month} className="flex-1 flex flex-col items-center">
                <div
                  className="w-full bg-gold-500 rounded-t-lg transition-all duration-500"
                  style={{
                    height: `${Math.max(
                      (data.count / Math.max(...stats.monthlyData.map((d) => d.count))) * 100,
                      4
                    )}%`,
                  }}
                />
                <p className="text-xs text-gray-400 mt-2">{data.month}</p>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Top Cocktails */}
        {stats.topCocktails.length > 0 && (
          <GlassCard className="mb-8">
            <h2 className="text-2xl font-serif text-white mb-4">Top Cocktails</h2>
            <div className="space-y-3">
              {stats.topCocktails.map((cocktail, index) => (
                <div
                  key={cocktail.name}
                  className="flex items-center justify-between py-2 border-b border-white/5 last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-gold-500 font-bold">{index + 1}</span>
                    <span className="text-white">{cocktail.name}</span>
                  </div>
                  <span className="text-gray-400">{cocktail.count} times</span>
                </div>
              ))}
            </div>
          </GlassCard>
        )}

        {/* Taste Preferences */}
        {Object.keys(stats.tastePreferences).length > 0 && (
          <GlassCard className="mb-8">
            <h2 className="text-2xl font-serif text-white mb-4">Taste Preferences</h2>
            <div className="flex flex-wrap gap-3">
              {Object.entries(stats.tastePreferences)
                .sort(([, a], [, b]) => b - a)
                .map(([taste, count]) => (
                  <div
                    key={taste}
                    className="px-4 py-2 bg-dark-700 rounded-lg"
                  >
                    <span className="text-white capitalize">{taste}</span>
                    <span className="text-gold-500 ml-2">{count}</span>
                  </div>
                ))}
            </div>
          </GlassCard>
        )}

        {/* Achievements */}
        <GlassCard>
          <h2 className="text-2xl font-serif text-white mb-4">Achievements</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className={`p-4 rounded-lg border ${
                  achievement.unlocked
                    ? 'border-gold-500 bg-gold-500/10'
                    : 'border-white/10 bg-dark-700 opacity-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      achievement.unlocked ? 'bg-gold-500' : 'bg-dark-600'
                    }`}
                  >
                    <Award size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-white font-medium">{achievement.name}</p>
                    <p className="text-sm text-gray-400">{achievement.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default Yearbook;
```

- [ ] **Step 2: Test yearbook**

```bash
npm start
```

Expected: Yearbook shows statistics, timeline, top cocktails, taste preferences, and achievements

- [ ] **Step 3: Commit**

```bash
git add src/pages/Yearbook.tsx
git commit -m "feat: implement cocktail yearbook with statistics and achievements"
```

---

## Task 15: Final Integration & Testing

**Covers:** All sections

**Files:**
- Modify: `src/App.tsx` (if needed)
- Create: `README.md`

**Interfaces:**
- Produces: Complete, working application

- [ ] **Step 1: Verify all pages work**

```bash
npm start
```

Test all pages:
- Home page loads with hero and feature cards
- Recipe database shows cocktails with filtering
- Recipe detail shows ingredients and instructions
- Measurement assistant scales ingredients
- Bar inventory allows adding/removing ingredients
- Ingredient encyclopedia shows ingredients with details
- Archives allow recording cocktails with ratings
- Yearbook shows statistics
- Recommendation page works with all methods

- [ ] **Step 2: Test responsive design**

Test on different screen sizes:
- Desktop (>1024px): 4-column grid, full header
- Tablet (768-1024px): 2-column grid
- Mobile (<768px): Single column, mobile header, bottom tab bar

- [ ] **Step 3: Test data persistence**

- Add items to bar inventory, refresh page, verify data persists
- Add cocktail records, refresh page, verify data persists
- Check localStorage for saved data

- [ ] **Step 4: Create README**

```markdown
# Bartender - Your Personal Cocktail Companion

A comprehensive web application for cocktail enthusiasts featuring recipe database, measurement assistant, personal bar inventory, ingredient encyclopedia, and AI-powered recommendations.

## Features

- **Cocktail Recipe Database**: Browse classic cocktails with filtering by base spirit, taste, color, and difficulty
- **Measurement Assistant**: Scale recipes based on your available measuring tools
- **My Bar Inventory**: Track your ingredients and see what cocktails you can make
- **Ingredient Encyclopedia**: Learn about spirits, mixers, and their flavor profiles
- **Cocktail Archives**: Record your creations with ratings and notes
- **Cocktail Yearbook**: View annual statistics and achievements
- **AI Recommendations**: Get personalized suggestions based on mood, keywords, or occasion

## Tech Stack

- React 18 with TypeScript
- Tailwind CSS for styling
- Framer Motion for animations
- React Router v6 for navigation
- LocalStorage/IndexedDB for data persistence
- MiMo API for AI recommendations

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Start the development server: `npm start`
4. Open http://localhost:3000

## Deployment

This application is configured for deployment on Vercel:

1. Push to GitHub
2. Connect repository to Vercel
3. Deploy automatically

## License

MIT
```

- [ ] **Step 5: Final commit**

```bash
git add .
git commit -m "feat: complete bartender web application with all features"
```

---

## Execution Checklist

- [ ] All tasks completed
- [ ] All tests passing
- [ ] Responsive design verified
- [ ] Data persistence working
- [ ] AI integration functional
- [ ] README created
- [ ] Ready for deployment