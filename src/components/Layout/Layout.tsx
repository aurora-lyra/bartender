import React from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './Header';
import MobileHeader from './MobileHeader';
import BottomTabBar from './BottomTabBar';

const AnimatePresenceWrapper = AnimatePresence as any;

interface LayoutProps {
  children: React.ReactNode;
}

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();

  return (
    <div className="min-h-screen min-h-[100dvh] bg-dark-950 relative overflow-hidden">
      {/* Subtle ambient background - reduced on mobile */}
      <div className="fixed inset-0 pointer-events-none z-0 hidden md:block">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gold-500/[0.03] rounded-full filter blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent-purple/[0.02] rounded-full filter blur-[100px]" />
      </div>

      <Header />
      <MobileHeader />

      <AnimatePresenceWrapper mode="out-in">
        <motion.main
          key={location.pathname}
          className="pt-16 pb-24 md:pb-8 relative z-10 safe-area-top"
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        >
          {children}
        </motion.main>
      </AnimatePresenceWrapper>

      <BottomTabBar />
    </div>
  );
};

export default Layout;
