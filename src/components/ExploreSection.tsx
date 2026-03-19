interface CategoryItem {
  name: string;
  image: string;
  href: string;
}

const categories: CategoryItem[] = [
  { name: "SAREES", image: "/images/explore-sarees.jpg", href: "/collections/sarees" },
  { name: "SUITS", image: "/images/explore-suits.jpg", href: "/collections/suits" },
  { name: "BLOUSES", image: "/images/explore-blouses.jpg", href: "/collections/blouses" },
  { name: "JEWELRY", image: "/images/explore-jewelry.jpg", href: "/collections/jewelry" },
  { name: "READY TO WEAR", image: "/images/explore-readytowear.jpg", href: "/collections/ready-to-wear" },
  { name: "ACCESSORIES", image: "/images/explore-accessories.jpg", href: "/collections/accessories" },
];

export default function ExploreSection() {
  return (
    <section className="px-6 sm:px-12" style={{ paddingTop: 47, paddingBottom: 48, backgroundColor: "#FAF0E6" }}>
      <h2
        className="text-center uppercase text-[20px] leading-[30px]"
        style={{ letterSpacing: "0.8px", fontFamily: "'DM Sans', sans-serif", color: "#3B2A4A" }}
      >
        Explore and elevate your style!
      </h2>

      <div className="mx-auto mt-6 grid max-w-[1832px] grid-cols-1 gap-6 md:grid-cols-2">
        {categories.map((category) => (
          <a
            key={category.name}
            href={category.href}
            className="group relative block overflow-hidden rounded-[6px]"
            style={{ aspectRatio: "892 / 909" }}
          >
            <img
              src={category.image}
              alt={category.name}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2D2D2D]/40 via-transparent to-transparent" />
            <span className="absolute bottom-8 left-8 text-3xl font-semibold uppercase tracking-wider sm:text-4xl md:bottom-10 md:left-10 md:text-5xl"
              style={{ fontFamily: "'DM Sans', sans-serif", color: "#FAF0E6" }}
            >
              {category.name}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
