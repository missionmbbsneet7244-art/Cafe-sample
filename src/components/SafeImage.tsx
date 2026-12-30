import { useState } from 'react';
import { BananaLeafEmblem } from './KolamMotifs';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
  loading = 'lazy',
  fallbackTitle,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 bg-[#E7F0EA] text-[#0E3B25] pattern-banana-light p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <BananaLeafEmblem className="h-9 w-9 text-[#0E3B25]/70" />
        {fallbackTitle && (
          <span className="font-display text-sm font-medium text-[#0E3B25]/80">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={{ objectPosition }}
      className={className}
    />
  );
}
