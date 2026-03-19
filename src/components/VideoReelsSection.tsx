import { useRef } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";

interface VideoReel {
  id: number;
  image: string;
  alt: string;
}

const reels: VideoReel[] = [
  { id: 1, image: "/images/reel-1.jpg", alt: "Maroon draped saree look" },
  { id: 2, image: "/images/reel-2.jpg", alt: "Black and gold striped saree" },
  { id: 3, image: "/images/reel-3.jpg", alt: "Red embroidered saree styling" },
  { id: 4, image: "/images/reel-4.jpg", alt: "Black one-shoulder drape saree" },
  { id: 5, image: "/images/reel-5.jpg", alt: "Silver sequin party saree" },
  { id: 6, image: "/images/reel-6.jpg", alt: "Pastel pink chiffon saree" },
  { id: 7, image: "/images/reel-7.jpg", alt: "Copper tissue saree draping" },
  { id: 8, image: "/images/reel-8.jpg", alt: "Burgundy velvet festive look" },
  { id: 9, image: "/images/reel-9.jpg", alt: "Wedding ceremony styling" },
];

export default function VideoReelsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -320 : 320,
      behavior: "smooth",
    });
  };

  return (
    <section
      className="w-full"
      style={{ backgroundColor: "#FAF0E6", padding: "32px 0" }}
    >
      <div className="relative">
        {/* Left Arrow */}
        <button
          type="button"
          onClick={() => scroll("left")}
          className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full p-2 shadow-md backdrop-blur-sm transition-opacity hover:opacity-80"
          style={{ backgroundColor: "rgba(250, 240, 230, 0.9)" }}
          aria-label="Scroll left"
        >
          <ChevronLeft size={20} color="#2D2D2D" />
        </button>

        {/* Right Arrow */}
        <button
          type="button"
          onClick={() => scroll("right")}
          className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full p-2 shadow-md backdrop-blur-sm transition-opacity hover:opacity-80"
          style={{ backgroundColor: "rgba(250, 240, 230, 0.9)" }}
          aria-label="Scroll right"
        >
          <ChevronRight size={20} color="#2D2D2D" />
        </button>

        {/* Reels Carousel */}
        <div
          ref={scrollRef}
          className="flex overflow-x-auto scroll-smooth"
          style={{
            scrollbarWidth: "none",
            gap: "6px",
            padding: "0 32px",
          }}
        >
          {reels.map((reel) => (
            <a
              key={reel.id}
              href="#"
              className="group relative flex-shrink-0 block overflow-hidden cursor-pointer"
              style={{
                width: "180px",
                aspectRatio: "298 / 527",
                borderRadius: "4px",
              }}
            >
              <img
                src={reel.image}
                alt={reel.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              {/* Play button overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div
                  className="rounded-full flex items-center justify-center"
                  style={{
                    width: "44px",
                    height: "44px",
                    backgroundColor: "rgba(250, 240, 230, 0.85)",
                  }}
                >
                  <Play
                    size={18}
                    color="#2D2D2D"
                    fill="#2D2D2D"
                    className="ml-0.5"
                  />
                </div>
              </div>
              {/* Bottom gradient overlay */}
              <div
                className="absolute bottom-0 left-0 right-0 h-1/4"
                style={{
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.3), transparent)",
                }}
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
