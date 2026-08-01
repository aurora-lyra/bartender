import React, { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  fallback?: string;
  className?: string;
  style?: React.CSSProperties;
  loading?: 'lazy' | 'eager';
  width?: number;
  height?: number;
}

const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  fallback = '🍸',
  className = '',
  style,
  loading = 'lazy',
  width,
  height,
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex items-center justify-center bg-dark-700 ${className}`}
        style={style}
        role="img"
        aria-label={alt}
      >
        <span className="text-2xl opacity-60" aria-hidden="true">{fallback}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={{ ...style, opacity: isLoaded ? 1 : 0, transition: 'opacity 0.3s ease' }}
      loading={loading}
      decoding="async"
      width={width}
      height={height}
      onLoad={() => setIsLoaded(true)}
      onError={() => setHasError(true)}
    />
  );
};

export default SafeImage;
