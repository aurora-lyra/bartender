import React from 'react';

interface PageFrameProps {
  children: React.ReactNode;
  width?: 'standard' | 'wide';
  className?: string;
}

/** Shared content frame for all product pages: one responsive gutter and width rule. */
const PageFrame: React.FC<PageFrameProps> = ({ children, width = 'standard', className = '' }) => (
  <div className={`app-page app-page--${width} ${className}`}>{children}</div>
);

export default PageFrame;
