import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface Product {
  id: string;
  name: string;
  category: string;
  categoryHref: string;
  image: string;
  hoverImage?: string;
  salePrice: number;
  originalPrice?: number;
  discount?: number;
  hasVariants?: boolean;
}

export interface ProductGridSectionProps {
  title: string;
  products: Product[];
  viewAllHref?: string;
}

function ProductCard({ product }: { product: Product }) {
  const formattedSalePrice = `₹ ${product.salePrice.toLocaleString("en-IN")}`;
  const formattedOriginalPrice = product.originalPrice
    ? `₹ ${product.originalPrice.toLocaleString("en-IN")}`
    : null;

  return (
    <div className="flex-shrink-0" style={{ width: "calc(25% - 18px)", minWidth: "260px" }}>
      {/* Image container with 2:3 aspect ratio */}
      <a
        href={`/products/${product.id}`}
        className="group relative block overflow-hidden"
        style={{ aspectRatio: "2 / 3" }}
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-opacity duration-500"
          loading="lazy"
        />
        {product.hoverImage && (
          <img
            src={product.hoverImage}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            loading="lazy"
          />
        )}

        {/* Hover "Choose options" / "Add to cart" button */}
        <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button
            type="button"
            className="w-full py-2.5 uppercase text-center cursor-pointer border-none transition-colors"
            style={{
              backgroundColor: "#E6E6FA",
              color: "#2D2D2D",
              fontSize: "11px",
              letterSpacing: "1.5px",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            {product.hasVariants ? "Choose options" : "Add to cart"}
          </button>
        </div>
      </a>

      {/* Product info */}
      <div className="mt-2.5 flex flex-col gap-1">
        {/* Category link */}
        <a
          href={product.categoryHref}
          className="no-underline hover:opacity-70 transition-opacity"
          style={{
            fontSize: "9px",
            letterSpacing: "1px",
            textTransform: "uppercase",
            color: "#2D2D2D",
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          {product.category}
        </a>

        {/* Product name */}
        <a
          href={`/products/${product.id}`}
          className="no-underline hover:opacity-70 transition-opacity truncate"
          style={{
            fontSize: "14px",
            color: "#2D2D2D",
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          {product.name}
        </a>

        {/* Price row */}
        <div className="flex items-center gap-2 flex-wrap">
          <span
            style={{
              fontSize: "14px",
              color: "#2D2D2D",
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 400,
            }}
          >
            {formattedSalePrice}
          </span>
          {formattedOriginalPrice && (
            <span
              className="line-through"
              style={{
                fontSize: "14px",
                color: "#2D2D2D",
                opacity: 0.45,
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              {formattedOriginalPrice}
            </span>
          )}
          {product.discount && product.discount > 0 && (
            <span
              style={{
                fontSize: "14px",
                color: "#2D2D2D",
                fontFamily: "'DM Sans', sans-serif",
                backgroundColor: "#FFE4E1",
                padding: "1px 6px",
                borderRadius: "20px",
              }}
            >
              Save {product.discount}%
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProductGridSection({
  title,
  products,
  viewAllHref = "/collections/all",
}: ProductGridSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = 380;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <section className="w-full" style={{ backgroundColor: "#FAF0E6", padding: "40px 0" }}>
      <h2
        className="text-center uppercase"
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "20px",
          fontWeight: 400,
          letterSpacing: "0.8px",
          color: "#3B2A4A",
        }}
      >
        {title}
      </h2>

      <div className="relative mt-6">
        <button
          type="button"
          onClick={() => scroll("left")}
          className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full p-2 shadow-md backdrop-blur-sm transition-opacity hover:opacity-80"
          style={{ backgroundColor: "rgba(250, 240, 230, 0.8)" }}
          aria-label="Scroll left"
        >
          <ChevronLeft size={20} color="#2D2D2D" />
        </button>

        <button
          type="button"
          onClick={() => scroll("right")}
          className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full p-2 shadow-md backdrop-blur-sm transition-opacity hover:opacity-80"
          style={{ backgroundColor: "rgba(250, 240, 230, 0.8)" }}
          aria-label="Scroll right"
        >
          <ChevronRight size={20} color="#2D2D2D" />
        </button>

        <div
          ref={scrollRef}
          className="flex overflow-x-auto scroll-smooth px-8"
          style={{ scrollbarWidth: "none", gap: "20px" }}
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <div className="mt-8 flex justify-center">
        <a
          href={viewAllHref}
          className="inline-block uppercase transition-colors no-underline hover:opacity-80"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "13px",
            letterSpacing: "2.34px",
            backgroundColor: "#E6E6FA",
            color: "#2D2D2D",
            border: "1px solid #E6E6FA",
            padding: "10.4px 28px",
            fontWeight: 400,
          }}
        >
          View all
        </a>
      </div>
    </section>
  );
}

export const newestEditionProducts: Product[] = [
  { id: "sunshine-yellow-halter-kurta", name: "2 Pc Set - Sunshine Yellow Cotton Schiffli Embroidery Halter Neck Sleeveless Kurta with Plazzo", category: "Suit", categoryHref: "/collections/types?q=Suit", image: "/images/product-1.jpg", salePrice: 5499, hasVariants: true },
  { id: "sunshine-yellow-schiffli-kurta", name: "2 Pc Set - Sunshine Yellow Cotton Allover Embroidered Schiffli Sleeveless Kurta with Pants", category: "Suit", categoryHref: "/collections/types?q=Suit", image: "/images/product-2.jpg", salePrice: 3999, hasVariants: true },
  { id: "sinful-green-border-kurta", name: "2 Pc Set - Sinful Green Cotton Border Schiffli Sleeveless Kurta with Pants", category: "Suit", categoryHref: "/collections/types?q=Suit", image: "/images/product-3.jpg", salePrice: 3999, hasVariants: true },
  { id: "sinful-green-allover-kurta", name: "2 Pc Set - Sinful Green Cotton Allover Embroidered Schiffli Sleeveless Kurta with Pants", category: "Suit", categoryHref: "/collections/types?q=Suit", image: "/images/product-4.jpg", salePrice: 3999, hasVariants: true },
  { id: "purple-sequin-blouse", name: "Purple Sequin Stripe Blouse – Free-Size Adjustable 32–40 inches | Partywear Ready-to-Wear Blouse", category: "Blouse", categoryHref: "/collections/types?q=Blouse", image: "/images/product-5.jpg", salePrice: 1999 },
];

export const bestsellersProducts: Product[] = [
  { id: "noel-dual-shade-chiffon", name: "Noel Dual Shade Butter Chiffon Saree with Self Blouse Fabric", category: "Saree", categoryHref: "/collections/types?q=Saree", image: "/images/product-6.jpg", salePrice: 3799, originalPrice: 4499, discount: 16 },
  { id: "barbie-pink-sequin-saree", name: "Barbie Pink Ombre' Knitted Sequin Saree with Blouse Fabric", category: "Saree", categoryHref: "/collections/types?q=Saree", image: "/images/product-7.jpg", salePrice: 6999 },
  { id: "black-grey-sequin-saree", name: "Black and Grey Ombre' Knitted Sequin Saree with Blouse Fabric", category: "Saree", categoryHref: "/collections/types?q=Saree", image: "/images/product-8.jpg", salePrice: 6999 },
  { id: "enigmatic-elegance-saree", name: "Enigmatic Elegance Saree – Dual-Shade Maroon-Green Metallic Satin with Pendants & Self Blouse Fabric", category: "Saree", categoryHref: "/collections/types?q=Saree", image: "/images/product-9.jpg", salePrice: 3499 },
  { id: "pink-lilac-chiffon-saree", name: "Pink Lilac Metallic Chiffon Saree with Sequin Lace", category: "Saree", categoryHref: "/collections/types?q=Saree", image: "/images/product-10.jpg", salePrice: 3999, originalPrice: 4499, discount: 11 },
];

export const exclusiveProducts: Product[] = [
  { id: "metallic-purple-satin-saree", name: "Metallic Purple Satin Saree with Self Blouse Fabric", category: "Saree", categoryHref: "/collections/types?q=Saree", image: "/images/product-11.jpg", salePrice: 2942, originalPrice: 4999, discount: 41 },
  { id: "born-pretty-chevron-saree", name: "Born Pretty Chevron Triangle Satin Saree with Blouse fabric", category: "Saree", categoryHref: "/collections/types?q=Saree", image: "/images/product-12.jpg", salePrice: 3999, originalPrice: 4499, discount: 11 },
  { id: "black-impression-net-saree", name: "Black Impression Net saree", category: "Saree", categoryHref: "/collections/types?q=Saree", image: "/images/product-13.jpg", salePrice: 3999, originalPrice: 4999, discount: 20 },
  { id: "black-gold-georgette-saree", name: "Black And Gold Impression Georgette Saree", category: "Saree", categoryHref: "/collections/types?q=Saree", image: "/images/product-14.jpg", salePrice: 3999, originalPrice: 4499, discount: 11 },
  { id: "fuchsia-black-surprise-saree", name: "Fuchsia Black Surprise Saree", category: "Saree", categoryHref: "/collections/types?q=Saree", image: "/images/product-15.jpg", salePrice: 4521, originalPrice: 4999, discount: 10 },
];
