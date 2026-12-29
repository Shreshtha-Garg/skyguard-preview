import { useEffect, useRef, useState } from 'react';

interface SmartImageProps {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  imgClassName?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  unavailableLabel?: string;
}

export function SmartImage({
  src,
  srcSet,
  sizes,
  alt,
  width,
  height,
  className = '',
  imgClassName = 'object-cover',
  loading = 'lazy',
  fetchPriority = 'auto',
  unavailableLabel = 'Image unavailable',
}: SmartImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    const el = imgRef.current;
    if (!el) return;
    if (el.complete && el.naturalWidth > 0) {
      setLoaded(true);
      setErrored(false);
    }
  }, [src]);

  return (
    <div className={`relative overflow-hidden bg-[var(--skeleton)] ${className}`}>
      {!loaded && !errored && (
        <div className="skeleton-shimmer" aria-hidden="true" />
      )}
      {errored ? (
        <div className="flex h-full w-full items-center justify-center p-4 text-center font-mono-meta text-[var(--ink-subtle)]">
          {unavailableLabel}
        </div>
      ) : (
        <img
          ref={imgRef}
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          decoding={loading === 'eager' ? 'sync' : 'async'}
          fetchPriority={fetchPriority}
          onLoad={() => {
            setLoaded(true);
            setErrored(false);
          }}
          onError={() => {
            setErrored(true);
            setLoaded(true);
          }}
          className={`h-full w-full transition-opacity duration-300 ease-out ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      )}
    </div>
  );
}
