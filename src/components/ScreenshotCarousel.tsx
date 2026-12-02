'use client';

import { useEffect, useState } from 'react';

export type CarouselImage = {
  src: string;
  alt: string;
};

type ScreenshotCarouselProps = {
  images: CarouselImage[];
  autoplayMs?: number;
  label?: string;
  initialIndex?: number;
  /** 'fade' crossfades between images with a gentle zoom; 'none' swaps them instantly. */
  effect?: 'none' | 'fade';
  /** Show the previous / next arrow buttons over the image. */
  showArrows?: boolean;
};

export function ScreenshotCarousel({
  images,
  autoplayMs,
  label = 'Screenshots',
  initialIndex = 0,
  effect = 'none',
  showArrows = true,
}: ScreenshotCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(initialIndex);

  useEffect(() => {
    if (!autoplayMs || images.length < 2) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % images.length);
    }, autoplayMs);

    return () => window.clearInterval(timer);
  }, [autoplayMs, images.length]);

  if (images.length === 0) return null;

  const activeImage = images[activeIndex];

  return (
    <div className={effect === 'fade' ? 'screenshot-carousel carousel-fade' : 'screenshot-carousel'} aria-label={label}>
      {images.length > 1 && (
        <div className="carousel-indicators">
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              className={index === activeIndex ? 'active' : ''}
              aria-label={`Show ${image.alt}`}
              aria-pressed={index === activeIndex}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
      )}
      <div className="carousel-stage">
        {effect === 'fade' ? (
          images.map((image, index) => (
            <img
              key={image.src}
              src={image.src}
              alt={index === activeIndex ? image.alt : ''}
              aria-hidden={index !== activeIndex}
              className={index === activeIndex ? 'is-active' : undefined}
            />
          ))
        ) : (
          <img src={activeImage.src} alt={activeImage.alt} />
        )}
        {showArrows && images.length > 1 && (
          <>
            <button
              type="button"
              className="carousel-control carousel-control-left"
              aria-label="Previous screenshot"
              onClick={() => setActiveIndex((activeIndex - 1 + images.length) % images.length)}
            >
              <span aria-hidden="true">&#8249;</span>
            </button>
            <button
              type="button"
              className="carousel-control carousel-control-right"
              aria-label="Next screenshot"
              onClick={() => setActiveIndex((activeIndex + 1) % images.length)}
            >
              <span aria-hidden="true">&#8250;</span>
            </button>
          </>
        )}
      </div>
    </div>
  );
}
