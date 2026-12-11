import {useState} from 'react';
import {UtensilsCrossed} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#231F1C] via-[#1B1816] to-[#12100E] p-6 text-center text-[#EAE4DC] ${className}`}
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C88A2E]/35 bg-[#C88A2E]/10 text-[#C88A2E]">
          <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className="font-display text-sm font-medium tracking-wide text-[#EAE4DC]/85">
          {fallbackTitle || alt}
        </span>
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
