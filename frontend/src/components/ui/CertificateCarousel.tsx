import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Award, ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { animationConfig } from '../../config/animations';

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  imageUrl?: string;
  credentialUrl?: string;
}

interface CertificateCarouselProps {
  certificates: Certificate[];
  autoPlay?: boolean;
  interval?: number;
}

/**
 * Auto-playing certificate carousel with smooth transitions
 */
export default function CertificateCarousel({
  certificates,
  autoPlay = true,
  interval = 4000,
}: CertificateCarouselProps) {
  const { t } = useTranslation(['hero']);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  // Swipe gesture handling
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goToNext();
      else goToPrev();
    }
  };

  const goToNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % certificates.length);
  }, [certificates.length]);

  const goToPrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + certificates.length) % certificates.length);
  }, [certificates.length]);

  const goToSlide = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  // Auto-play
  useEffect(() => {
    if (!autoPlay || certificates.length <= 1) return;

    const timer = setInterval(goToNext, interval);
    return () => clearInterval(timer);
  }, [autoPlay, interval, goToNext, certificates.length]);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95,
    }),
  };

  if (certificates.length === 0) return null;

  const currentCert = certificates[currentIndex];

  return (
    <div className="relative w-full">
      {/* Carousel container */}
      <div
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/[0.03] to-white/[0.01] border border-white/10 backdrop-blur-sm"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Certificate display */}
        <div className="relative h-[380px] sm:h-[420px]">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: 'spring', stiffness: 300, damping: 30 },
                opacity: { duration: animationConfig.duration.fast },
                scale: { duration: animationConfig.duration.fast },
              }}
              className="absolute inset-0 p-6 flex flex-col"
            >
              {/* Certificate visual */}
              <div className="flex-1 flex items-center justify-center mb-3">
                {currentCert.imageUrl ? (
                  <img
                    src={currentCert.imageUrl}
                    alt={currentCert.title}
                    loading="lazy"
                    decoding="async"
                    className="max-h-[280px] sm:max-h-[320px] object-contain rounded-lg shadow-lg"
                  />
                ) : (
                  <div className="w-48 h-36 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30 flex items-center justify-center">
                    <Award className="w-16 h-16 text-primary" />
                  </div>
                )}
              </div>

              {/* Certificate title only */}
              <div className="text-center pb-2">
                <h4 className="font-display text-sm font-bold text-white">
                  {currentCert.title}
                </h4>
              </div>

              {/* Credential link */}
              {currentCert.credentialUrl && (
                <a
                  href={currentCert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-4 right-4 p-3 rounded-lg bg-white/5 hover:bg-white/10 text-secondary transition-colors"
                  aria-label={t('hero:certificates.viewCredential')}
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation arrows */}
        {certificates.length > 1 && (
          <>
            <button
              onClick={goToPrev}
              className="absolute left-2 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/40 hover:bg-black/60 text-white/80 hover:text-white transition-all backdrop-blur-sm"
              aria-label={t('hero:certificates.prev')}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={goToNext}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/40 hover:bg-black/60 text-white/80 hover:text-white transition-all backdrop-blur-sm"
              aria-label={t('hero:certificates.next')}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}

        {/* Dots indicator */}
        {certificates.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
            {certificates.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-8 h-8 flex items-center justify-center rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-secondary/30'
                    : 'hover:bg-white/10'
                }`}
                aria-label={t('hero:certificates.goToSlide', { index: index + 1 })}
              >
                <div className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-secondary'
                    : 'bg-white/30'
                }`} />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Title */}
      <div className="mt-4 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
          <Award className="w-3.5 h-3.5 text-primary" />
          <span className="text-[10px] font-mono font-medium tracking-widest text-primary uppercase">
            {t('hero:certificates.sectionTitle')}
          </span>
        </div>
      </div>
    </div>
  );
}
