interface Occasion {
  label: string;
  subtitle: string;
  image: string;
  href: string;
}

const occasions: Occasion[] = [
  {
    label: "Wedding",
    subtitle: "Bridal & trousseau",
    image: "/images/story-3.jpg",
    href: "/collections/wedding",
  },
  {
    label: "Festive",
    subtitle: "Diwali, Navratri & more",
    image: "/images/story-4.jpg",
    href: "/collections/festive",
  },
  {
    label: "Party",
    subtitle: "Cocktails & receptions",
    image: "/images/story-2.jpg",
    href: "/collections/party",
  },
  {
    label: "Everyday",
    subtitle: "Effortless elegance",
    image: "/images/story-1.jpg",
    href: "/collections/everyday",
  },
  {
    label: "Office",
    subtitle: "Subtle & sophisticated",
    image: "/images/story-6.jpg",
    href: "/collections/office",
  },
];

export default function StoriesRow() {
  return (
    <section
      className="w-full"
      style={{ backgroundColor: "#FAF0E6", padding: "36px 0 28px" }}
    >
      <h2
        className="text-center uppercase"
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "11px",
          fontWeight: 500,
          letterSpacing: "3px",
          color: "#3B2A4A",
          marginBottom: "24px",
        }}
      >
        Shop by Occasion
      </h2>

      <div className="flex justify-center" style={{ gap: "12px", padding: "0 32px" }}>
        {occasions.map((occasion) => (
          <a
            key={occasion.label}
            href={occasion.href}
            className="group relative block overflow-hidden flex-1 no-underline"
            style={{
              maxWidth: "220px",
              aspectRatio: "3 / 4",
              borderRadius: "6px",
            }}
          >
            <img
              src={occasion.image}
              alt={occasion.label}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
            />
            {/* Gradient overlay */}
            <div
              className="absolute inset-0 transition-opacity duration-500"
              style={{
                background:
                  "linear-gradient(to top, rgba(59,42,74,0.75) 0%, rgba(59,42,74,0.15) 50%, transparent 100%)",
              }}
            />
            {/* Text */}
            <div
              className="absolute bottom-0 left-0 right-0 flex flex-col items-center"
              style={{ padding: "20px 12px" }}
            >
              <span
                className="uppercase text-center"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "14px",
                  letterSpacing: "2.5px",
                  color: "#FAF0E6",
                  fontWeight: 500,
                }}
              >
                {occasion.label}
              </span>
              <span
                className="text-center mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "11px",
                  color: "rgba(250, 240, 230, 0.8)",
                  letterSpacing: "0.5px",
                }}
              >
                {occasion.subtitle}
              </span>
              {/* Underline accent */}
              <div
                className="mt-2 transition-all duration-500 group-hover:w-8"
                style={{
                  width: "16px",
                  height: "1px",
                  backgroundColor: "rgba(250, 240, 230, 0.6)",
                }}
              />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
