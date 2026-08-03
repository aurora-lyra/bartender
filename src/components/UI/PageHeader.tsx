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
      className="page-header"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="page-header__inner">
        <div className="flex items-center justify-between">
          <div className="z-10">
            <p className="page-header__kicker">THE BARTENDER'S LIBRARY</p>
            <h1 className="page-header__title">
              {title}
            </h1>
            {titleEn && (
              <p className="page-header__english">
                {titleEn}
              </p>
            )}
            {subtitle && (
              <p className="page-header__subtitle">
                {subtitle}
              </p>
            )}
            {children}
          </div>
          {icon && (
            <div className="page-header__icon">
              <div>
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
