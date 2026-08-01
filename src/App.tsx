import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { BarProvider } from './context/BarContext';
import { ArchiveProvider } from './context/ArchiveContext';
import Layout from './components/Layout/Layout';
import ErrorBoundary from './components/UI/ErrorBoundary';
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
import Wines from './pages/Wines';

function App() {
  return (
    <ErrorBoundary>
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
                  <Route path="/wines" element={<Wines />} />
                </Routes>
              </Layout>
            </Router>
          </ArchiveProvider>
        </BarProvider>
      </AppProvider>
    </ErrorBoundary>
  );
}

export default App;
