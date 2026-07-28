# [S1] Bartender Web Application Design Specification

## [S2] Problem Statement
Create a comprehensive bartender web application with mobile and desktop support, featuring cocktail recipe database, measurement assistant, personal bar inventory, ingredient encyclopedia, cocktail archives, and AI-powered recommendations.

## [S3] Solution Overview
Build a single-page application (SPA) with React, TypeScript, Tailwind CSS, and Framer Motion. The application will feature a dark glassmorphism design with gold accents, responsive layout, and local storage for data persistence.

## [S4] Technical Stack
- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **State Management**: React Context + useReducer
- **Routing**: React Router v6
- **Storage**: LocalStorage/IndexedDB
- **AI Integration**: MiMo API (sk-c6hcad11kxv4itgdugs48e1szzjimjzvkbvn783ljr69fy93)
- **Deployment**: Vercel

## [S5] Design System

### Color Palette
- **Background**: #121212 (dark gray)
- **Card Background**: rgba(30, 30, 30, 0.7) with backdrop-filter: blur(10px)
- **Primary Accent**: #c9a96e (gold)
- **Secondary Accent**: #d4b87a (light gold)
- **Text Primary**: #ffffff (white)
- **Text Secondary**: #e0e0e0 (light gray)
- **Text Tertiary**: #888888 (medium gray)

### Typography
- **Headings**: Playfair Display (serif)
- **Body**: Inter (sans-serif)
- **Chinese**: Noto Sans SC

### Components
- **Glass Cards**: Rounded corners (16px), blur effect, subtle border
- **Gradient Buttons**: Linear gradient from #b8976a to #d4b87a
- **Icons**: Feather Icons (line style, 1.5px stroke)

## [S6] Feature Modules

### [S6.1] Cocktail Recipe Database
**Classification Methods**:
- Base spirit (whiskey, vodka, rum, gin, tequila, brandy)
- Taste profile (sweet, sour, bitter, refreshing, strong)
- Color (clear, amber, pink, red, green, blue)
- Difficulty level (beginner, intermediate, advanced)
- Occasion (party, date, casual, celebration)

**Recipe Details**:
- Ingredient list with measurements
- Step-by-step instructions
- Recipe variations
- High-quality cocktail images (from web)

### [S6.2] Measurement Assistant
**Functionality**:
- User inputs base spirit amount (e.g., 30ml)
- Automatically calculates all other ingredients proportionally
- Supports various measurement units (ml, oz, parts)
- Provides common household equivalents (caps, spoons)

### [S6.3] My Bar Inventory
**Tracking Features**:
- Ingredient name
- Brand
- Quantity/Volume
- Purchase date
- Search and filter capabilities
- Quick add to inventory

### [S6.4] Ingredient Encyclopedia
**Information Provided**:
- Flavor profile description
- Pairing recommendations
- Classic cocktails using this ingredient
- Storage recommendations
- Substitutes

### [S6.5] Cocktail Archives
**Recording Features**:
- Rating system (1-5 stars)
- Simple notes
- Date of creation
- Ingredient list used

### [S6.6] Cocktail Yearbook
**Annual Statistics**:
- Total cocktails made
- Most frequent cocktails
- Taste preference analysis
- Monthly timeline
- Achievement badges (e.g., "First Cocktail", "Mixologist Level 1", "Flavor Explorer")

### [S6.7] Today's Recommendation
**Recommendation Methods**:
- Keyword selection (refreshing, rich, sour, sweet, aftertaste)
- Mood description (free text)
- Random recommendation
- AI-powered recommendation based on history
- Scene-based recommendation (date night, house party, casual drinks, celebration, relaxation)

## [S7] Data Architecture

### [S7.1] Data Models

#### Cocktail
```typescript
interface Cocktail {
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

interface CocktailIngredient {
  id: string;
  name: string;
  amount: number;
  unit: string;
  optional: boolean;
}

interface Variation {
  name: string;
  description: string;
  ingredients: CocktailIngredient[];
}
```

#### Ingredient
```typescript
interface Ingredient {
  id: string;
  name: string;
  nameEn: string;
  category: string;
  flavor: string[];
  pairsWith: string[]; // ingredient IDs
  cocktails: string[]; // cocktail IDs
  image: string;
  description: string;
  storageTips: string;
  substitutes: string[];
}
```

#### UserInventory
```typescript
interface UserInventory {
  id: string;
  ingredientId: string;
  brand: string;
  quantity: number;
  unit: string;
  purchaseDate: string;
}
```

#### CocktailRecord
```typescript
interface CocktailRecord {
  id: string;
  cocktailId: string;
  rating: number;
  notes: string;
  date: string;
  ingredients: { id: string; amount: number; unit: string }[];
}
```

### [S7.2] Storage Strategy
- **Cocktail Database**: Static JSON files (loaded once)
- **User Data**: 
  - LocalStorage: User preferences, simple settings
  - IndexedDB: Inventory, cocktail records, yearbook data
- **Images**: External URLs (Unsplash, Pexels)
- **Data Sync**: Future enhancement with cloud storage

## [S8] Application Structure (SPA)

### [S8.1] Routing Structure
- **/** - Home page (dashboard)
- **/recipes** - Cocktail recipe database
- **/recipes/:id** - Individual recipe details
- **/measurement** - Measurement assistant
- **/bar** - My bar inventory
- **/ingredients** - Ingredient encyclopedia
- **/ingredients/:id** - Individual ingredient details
- **/archives** - Cocktail archives
- **/yearbook** - Cocktail yearbook
- **/recommendation** - Today's recommendation

### [S8.2] Desktop Layout
1. **Header**: Fixed navigation with logo, menu items, search, user avatar
2. **Main Content**: Route-based content area
3. **Sidebar**: Optional sidebar for filters/categories
4. **Footer**: Minimal footer with links

### [S8.3] Mobile Layout
1. **Header**: Hamburger menu, logo, notification icon
2. **Main Content**: Full-width route-based content
3. **Bottom Tab Bar**: 5 tabs (Home, Recipes, Mix[center], Favorites, Profile)

## [S9] Animation Specifications

### [S9.1] Micro-interactions
- **Hover Effects**: Cards lift slightly (translateY(-2px)), shadow deepens
- **Click Feedback**: Button color darkens or scales (scale(0.98))
- **Transitions**: All state changes use transition: all 0.3s ease

### [S9.2] Page Animations
- **Scroll Animations**: Cards fade in + slide up (Intersection Observer)
- **Parallax Scrolling**: Hero background image slight parallax movement
- **Loading States**: Skeleton screens for content loading

### [S9.3] Page Transitions
- **Enter**: Fade in + slide up (0.3s ease)
- **Exit**: Fade out + slide down (0.2s ease)

## [S10] Responsive Design Breakpoints
- **Desktop**: >1024px (4-column grid)
- **Tablet**: 768px-1024px (2-column grid)
- **Mobile**: <768px (single column stack)

## [S11] API Integration

### [S11.1] MiMo API Configuration
- **Endpoint**: https://api.mimo.com/v1/chat/completions (placeholder - needs verification)
- **API Key**: sk-c6hcad11kxv4itgdugs48e1szzjimjzvkbvn783ljr69fy93
- **Model**: mimo-v2.5-pro

### [S11.2] AI Recommendation Features
- **Mood-based Recommendation**: User describes mood, AI suggests cocktails
- **Keyword-based Recommendation**: Select keywords, AI matches cocktails
- **History-based Recommendation**: AI analyzes past preferences
- **Scene-based Recommendation**: AI suggests based on occasion

## [S12] Performance Requirements
- **First Contentful Paint**: <1.5s
- **Largest Contentful Paint**: <2.5s
- **Cumulative Layout Shift**: <0.1
- **First Input Delay**: <100ms

## [S13] Accessibility Requirements
- **Color Contrast**: WCAG AA compliance
- **Keyboard Navigation**: Full keyboard accessibility
- **Screen Readers**: ARIA labels for all interactive elements
- **Focus Management**: Visible focus indicators

## [S14] Security Considerations
- **API Key Protection**: Environment variables for API keys
- **Input Validation**: Sanitize all user inputs
- **XSS Prevention**: React's built-in XSS protection
- **Data Privacy**: Local storage only, no server-side data

## [S15] Testing Strategy
- **Unit Tests**: Jest + React Testing Library
- **Integration Tests**: Cypress for E2E testing
- **Visual Regression**: Chromatic for visual testing
- **Performance Testing**: Lighthouse CI

## [S16] Deployment Strategy
- **Platform**: Vercel
- **CI/CD**: GitHub Actions
- **Environment**: Production, Preview, Development
- **Monitoring**: Vercel Analytics

## [S17] Future Enhancements
- **User Accounts**: Firebase Authentication
- **Cloud Sync**: Supabase for data synchronization
- **Social Features**: Share cocktails with friends
- **Advanced Analytics**: Detailed usage statistics
- **Offline Support**: PWA with service worker