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
