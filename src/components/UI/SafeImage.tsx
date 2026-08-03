import React, { useEffect, useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  /** Kept for backwards compatibility; failures now use a consistent vector placeholder. */
  fallback?: string;
  /** Local image shown if the source fails (defaults to the project cocktail catalogue image). */
  fallbackSrc?: string;
  className?: string;
  style?: React.CSSProperties;
  loading?: 'lazy' | 'eager';
  width?: number;
  height?: number;
}

const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  fallbackSrc = '/images/editorial/cocktail-catalog-fallback.png',
  className = '',
  style,
  loading = 'lazy',
  width,
  height,
}) => {
  const [usingFallback, setUsingFallback] = useState(!src);
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setUsingFallback(!src);
    setHasError(false);
    setIsLoaded(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        className={`flex items-center justify-center bg-dark-700 ${className}`}
        style={style}
        role="img"
        aria-label={alt}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="w-7 h-7 text-gold-500/50" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 18.5 9.2 13l3.4 3.4L16 13l4 5.5" />
          <path d="M4 5.5h16v13H4z" />
          <circle cx="9" cy="9" r="1.4" />
        </svg>
      </div>
    );
  }

  return (
    <img
      src={usingFallback ? fallbackSrc : src}
      alt={alt}
      className={className}
      style={{ ...style, opacity: isLoaded ? 1 : 0, transition: 'opacity 0.3s ease' }}
      loading={loading}
      decoding="async"
      width={width}
      height={height}
      onLoad={() => setIsLoaded(true)}
      onError={() => {
        if (usingFallback) setHasError(true);
        else { setUsingFallback(true); setIsLoaded(false); }
      }}
    />
  );
};

export default SafeImage;
