import { useState } from 'react';
import { Flame } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async' | 'auto';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'La Main à la Pâte',
  loading = 'lazy',
  decoding = 'async',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#1A1512] text-[#C4B8A8] px-6 text-center ${className}`}
      >
        <Flame className="w-6 h-6 text-[#B5915A] mb-2" aria-hidden="true" />
        <span className="font-display text-base italic text-[#F2ECE2]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
