import React from 'react';
import { motion } from 'framer-motion';

interface GradientButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'gold';
}

const GradientButton: React.FC<GradientButtonProps> = ({
  children,
  onClick,
  disabled = false,
  className = '',
  size = 'md',
  variant = 'default',
}) => {
  const sizeClasses = {
    sm: 'py-2 px-4 text-sm min-h-[40px]',
    md: 'py-3 px-6 text-base min-h-[48px]',
    lg: 'py-4 px-8 text-lg min-h-[52px]',
  };

  const variantClasses = {
    default: 'btn-dark',
    gold: 'gradient-button',
  };

  return (
    <motion.button
      className={`${variantClasses[variant]} ${sizeClasses[size]} ${className} inline-flex items-center justify-center ${
        disabled ? 'opacity-50 cursor-not-allowed' : ''
      }`}
      onClick={onClick}
      disabled={disabled}
      whileHover={
        !disabled
          ? {
              scale: 1.02,
              y: -2,
            }
          : {}
      }
      whileTap={!disabled ? { scale: 0.98 } : {}}
      transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
    >
      {children}
    </motion.button>
  );
};

export default GradientButton;
