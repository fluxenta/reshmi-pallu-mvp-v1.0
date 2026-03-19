import { useState, useEffect, useCallback } from 'react';

interface Slide {
  id: number;
  image: string;
  alt: string;
}

const slides: Slide[] = [
  { id: 1, image: '/images/hero9.jpeg', alt: 'Premium designer sarees' },
  { id: 2, image: '/images/hero10.jpg', alt: 'Elegant ethnic wear collection' },
];

const AUTOPLAY_INTERVAL = 5000;

export default function HeroSlideshow() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      if (index === currentSlide || isTransitioning) return;
      setIsTransitioning(true);
      setCurrentSlide(index);
      setTimeout(() => setIsTransitioning(false), 700);
    },
    [currentSlide, isTransitioning]
  );

  const nextSlide = useCallback(() => {
    const next = (currentSlide + 1) % slides.length;
    goToSlide(next);
  }, [currentSlide, goToSlide]);

  useEffect(() => {
    const timer = setInterval(nextSlide, AUTOPLAY_INTERVAL);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section className="relative w-full overflow-hidden" style={{ height: '85vh', minHeight: '550px', maxHeight: '900px', backgroundColor: '#2D2D2D' }}>
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className="absolute inset-0 w-full h-full transition-opacity duration-700 ease-in-out"
          style={{ opacity: index === currentSlide ? 1 : 0 }}
          aria-hidden={index !== currentSlide}
        >
          <img
            src={slide.image}
            alt={slide.alt}
            className="w-full h-full object-cover"
            loading={index === 0 ? 'eager' : 'lazy'}
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-gradient-to-r from-[#2D2D2D]/60 via-[#2D2D2D]/30 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2D2D2D]/40 via-transparent to-transparent pointer-events-none" />

      <div className="absolute inset-0 flex flex-col justify-center items-start px-8 sm:px-12 md:px-20 lg:px-28">
        <h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-wide leading-tight"
          style={{
            fontFamily: "'Georgia', 'Times New Roman', 'Playfair Display', serif",
            fontStyle: 'italic',
            fontWeight: 400,
            color: '#FAF0E6',
          }}
        >
          BORN TO DAZZLE
        </h1>
        <div className="mt-4 sm:mt-6 px-5 py-2.5 sm:px-6 sm:py-3" style={{ border: '1px solid rgba(250, 240, 230, 0.6)' }}>
          <p
            className="text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.25em]"
            style={{ fontFamily: "'Georgia', 'Times New Roman', serif", color: '#FAF0E6' }}
          >
            CRAFTED TO STAND OUT&mdash;JUST LIKE YOU.
          </p>
        </div>
      </div>

      <div className="absolute bottom-6 right-6 sm:bottom-8 sm:right-8 md:bottom-10 md:right-12 flex items-center z-10">
        <div className="flex items-center" style={{ gap: '15px' }}>
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === currentSlide ? 'true' : undefined}
              className="p-0 border-0 bg-transparent cursor-pointer transition-opacity duration-300"
            >
              <span
                className="block rounded-full"
                style={{
                  width: '6px',
                  height: '6px',
                  backgroundColor: '#FAF0E6',
                  opacity: index === currentSlide ? 1 : 0.4,
                }}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
