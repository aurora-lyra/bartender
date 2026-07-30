import React from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
  variant?: 'default' | 'light' | 'elevated';
}

const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  hover = true,
  onClick,
  variant = 'default',
}) => {
  const variantClasses = {
    default: 'glass-card',
    light: 'glass-card-light',
    elevated: 'glass-card shadow-2xl',
  };

  return (
    <motion.div
      className={`${variantClasses[variant]} p-5 relative overflow-hidden ${onClick ? 'touch-ripple cursor-pointer' : ''} ${className}`}
      whileHover={
        hover
          ? {
              y: -2,
              transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
            }
          : {}
      }
      whileTap={onClick ? { scale: 0.98 } : {}}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;
