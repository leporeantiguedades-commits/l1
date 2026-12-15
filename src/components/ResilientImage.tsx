import {useState} from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackIcon = 'museum',
  fallbackLabel,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-surface-cream via-surface-container-low to-antique-gold-light/40 flex flex-col items-center justify-center p-4 text-center select-none"
      >
        <span className="material-symbols-outlined text-[36px] text-antique-gold-dark mb-1.5">
          {fallbackIcon}
        </span>
        {fallbackLabel && (
          <span className="font-serif text-xs font-medium text-navy-deep line-clamp-2">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
