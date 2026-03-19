import { useState, useEffect, useCallback } from "react";

const MESSAGES = [
  <>
    Use <span className="font-bold">WELCOME5</span> for 5% off your first
    purchase!
  </>,
  <>
    Get flat Rs. 300 off on a minimum purchase of Rs. 2499 - Use Code{" "}
    <span className="font-bold">SWT300</span>
  </>,
  <>Free shipping on orders above Rs. 999</>,
];

const ROTATION_INTERVAL = 4000;

export default function AnnouncementBar() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  const transitionToSlide = useCallback((nextIndex: number) => {
    setIsVisible(false);
    setTimeout(() => {
      setCurrentIndex(nextIndex);
      setIsVisible(true);
    }, 200);
  }, []);

  const goToNext = useCallback(() => {
    const nextIndex = (currentIndex + 1) % MESSAGES.length;
    transitionToSlide(nextIndex);
  }, [currentIndex, transitionToSlide]);

  const goToPrev = useCallback(() => {
    const prevIndex =
      (currentIndex - 1 + MESSAGES.length) % MESSAGES.length;
    transitionToSlide(prevIndex);
  }, [currentIndex, transitionToSlide]);

  useEffect(() => {
    const timer = setInterval(goToNext, ROTATION_INTERVAL);
    return () => clearInterval(timer);
  }, [goToNext]);

  return (
    <div
      className="w-full flex items-center justify-center px-4 py-2"
      style={{ backgroundColor: "#FFE4E1" }}
    >
      <button
        onClick={goToPrev}
        aria-label="Previous announcement"
        className="shrink-0 p-1 text-[#2D2D2D] hover:opacity-70 transition-opacity"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 12L6 8L10 4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <p
        className="mx-4 text-center uppercase select-none"
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "11px",
          letterSpacing: "0.44px",
          lineHeight: "18.15px",
          color: "#2D2D2D",
          opacity: isVisible ? 1 : 0,
          transition: "opacity 200ms ease-in-out",
        }}
      >
        {MESSAGES[currentIndex]}
      </p>

      <button
        onClick={goToNext}
        aria-label="Next announcement"
        className="shrink-0 p-1 text-[#2D2D2D] hover:opacity-70 transition-opacity"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6 4L10 8L6 12"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}
