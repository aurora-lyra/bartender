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
