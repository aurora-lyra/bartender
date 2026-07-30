import React from 'react';
import { motion } from 'framer-motion';

interface PageHeaderProps {
  title: string;
  titleEn?: string;
  subtitle?: string;
  icon?: React.ReactNode;
  children?: React.ReactNode;
}

const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  titleEn,
  subtitle,
  icon,
  children,
}) => {
  return (
    <motion.div
      className="relative mb-6 md:mb-8 overflow-hidden rounded-2xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="glass-card p-5 md:p-8 relative">
        <div className="flex items-center justify-between">
          <div className="z-10">
            <h1 className="text-2xl md:text-4xl font-serif text-white mb-1">
              {title}
            </h1>
            {titleEn && (
              <p className="text-base md:text-xl text-gold-400 italic font-serif mb-1.5 md:mb-2">
                {titleEn}
              </p>
            )}
            {subtitle && (
              <p className="text-gray-400 text-xs md:text-base max-w-lg">
                {subtitle}
              </p>
            )}
            {children}
          </div>
          {icon && (
            <div className="hidden md:flex flex-shrink-0 ml-6 w-24 h-24 lg:w-32 lg:h-32 rounded-2xl bg-gold-500/10 border border-gold-500/20 items-center justify-center">
              <div className="text-gold-500">
                {icon}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default PageHeader;
