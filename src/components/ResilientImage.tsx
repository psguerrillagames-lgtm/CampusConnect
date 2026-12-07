import { useState } from 'react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  fallbackIcon: string;
  className?: string;
  id?: string;
  style?: React.CSSProperties;
}

export function ResilientImage({
  src,
  alt,
  fallbackIcon,
  className = '',
  id,
  style,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center bg-surface-container-low text-outline p-gutter-md"
        aria-label={alt}
      >
        <span className="material-symbols-outlined text-[48px]" aria-hidden="true">
          {fallbackIcon}
        </span>
      </div>
    );
  }

  return (
    <img
      id={id}
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      style={style}
    />
  );
}
