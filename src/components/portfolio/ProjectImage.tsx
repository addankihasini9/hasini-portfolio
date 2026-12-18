import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getOptimizedCloudinaryUrl } from '@/lib/cloudinary';
import assistantConcept from '@/assets/ai-assistant-concept.jpg';

interface ProjectImageProps {
  src?: string | null | undefined;
  alt: string;
  className?: string;
  fallbackText?: string;
  isSpecialAI?: boolean;
}

export const ProjectImage: React.FC<ProjectImageProps> = ({ 
  src, 
  alt, 
  className = "", 
  fallbackText = "Project Preview",
  isSpecialAI = false
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  
  // Use responsive widths for Cloudinary optimization
  const getResponsiveSrc = (w: number) => isSpecialAI ? assistantConcept : src ? getOptimizedCloudinaryUrl(src, w) : null;

  useEffect(() => {
    setHasError(false);
    
    if (!src && !isSpecialAI) {
      setIsLoading(false);
      return;
    }

    if (imgRef.current?.complete) {
      if (imgRef.current.naturalWidth > 0) {
        setIsLoading(false);
      } else {
        setHasError(true);
        setIsLoading(false);
      }
      return;
    }

    setIsLoading(true);
  }, [src, alt, isSpecialAI]);

  const handleLoad = () => {
    setIsLoading(false);
  };

  const handleError = () => {
    console.warn(`PROJECT IMAGE — could not load screenshot for: ${alt}`, { src });
    setHasError(true);
    setIsLoading(false);
  };

  // Base URL for the image
  const defaultSrc = getResponsiveSrc(800);
  
  // Generate srcset for responsive images (Cloudinary public IDs only)
  const isCloudinaryId =
    Boolean(src) &&
    !isSpecialAI &&
    !src!.startsWith('http') &&
    !src!.startsWith('/') &&
    !src!.startsWith('data:') &&
    !src!.startsWith('blob:');
  const srcSet = isCloudinaryId
    ? [400, 800, 1200].map(w => `${getOptimizedCloudinaryUrl(src!, w)} ${w}w`).join(', ')
    : undefined;

  return (
    <div className={`relative overflow-hidden w-full h-full bg-secondary/20 ${className}`}>
      {/* Skeleton Loading State - Improved Placeholder */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-20 flex items-center justify-center bg-secondary/80 backdrop-blur-sm"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 translate-x-[-100%] animate-[shimmer_2s_infinite]" />
            <div className="flex flex-col items-center gap-3">
              <div className="w-8 h-8 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
              <span className="text-xs font-bold text-primary uppercase tracking-widest animate-pulse">
                Loading...
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Real Screenshot with Responsive Sizes */}
      {!hasError && defaultSrc ? (
        <img
          ref={imgRef}
          src={defaultSrc}
          srcSet={srcSet}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          alt={alt}
          width={1200}
          height={800}
          onLoad={handleLoad}
          onError={handleError}
          className={`w-full h-full object-cover transition-all duration-1000 ease-out ${isLoading ? 'opacity-0 scale-110 blur-xl' : 'opacity-100 scale-100 blur-0'}`}
          loading="eager"
        />
      ) : (
        /* Error/Missing Fallback */
        (
          <div
            role="img"
            aria-label={alt}
            className="w-full h-full bg-secondary/40 flex flex-col items-center justify-center p-6 text-center space-y-2.5 z-10 border border-white/10"
          >
            <div className="w-11 h-11 rounded-2xl bg-white/10 flex items-center justify-center text-muted-foreground ring-1 ring-white/15">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
            </div>
            <div className="space-y-1">
              <span className="text-xs font-semibold text-primary tracking-wider uppercase block">
                {!src ? 'Screenshot to confirm' : 'Image unavailable'}
              </span>
              <span className="text-xs font-medium text-muted-foreground block max-w-[220px] truncate">
                {alt} · {fallbackText}
              </span>
            </div>
          </div>
        )
      )}
    </div>
  );
};
