interface BlogPost {
  id: number;
  title: string;
  image: string;
  slug: string;
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "How to Wear and Style a Banarasi Saree Perfectly",
    image: "/images/blog-1.jpg",
    slug: "how-to-wear-and-style-a-banarasi-saree-perfectly",
  },
  {
    id: 2,
    title: "Can sarees be worn in all seasons? Sarees for Every Season: Timeless Elegance, All Year Round",
    image: "/images/blog-1.jpg",
    slug: "can-sarees-be-worn-in-all-seasons",
  },
  {
    id: 3,
    title: "Is Chiffon a Luxury Fabric? Is it Difficult to Wear?",
    image: "/images/blog-3.jpg",
    slug: "is-chiffon-a-luxury-fabric",
  },
  {
    id: 4,
    title: "Occasions and Styling Tips for Satin Sarees",
    image: "/images/blog-3.jpg",
    slug: "occasions-and-styling-tips-for-satin-sarees",
  },
];

export default function BlogSection() {
  return (
    <section className="w-full py-16 px-4 md:px-8 lg:px-12" style={{ backgroundColor: "#FAF0E6" }}>
      <h2
        className="text-center uppercase mb-10"
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "20px",
          fontWeight: 400,
          letterSpacing: "0.8px",
          color: "#3B2A4A",
        }}
      >
        Latest from Reshmi Pallu's Blog
      </h2>

      <div
        className="max-w-[1920px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
        style={{ gap: "44px" }}
      >
        {blogPosts.map((post) => (
          <article key={post.id} className="flex flex-col">
            <a
              href={`/blogs/blog/${post.slug}`}
              className="block overflow-hidden rounded-[4px]"
              style={{ aspectRatio: "427 / 569" }}
            >
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover transition-transform duration-500 ease-in-out hover:scale-110"
              />
            </a>

            <div className="flex flex-col" style={{ marginTop: "20px" }}>
              {/* Blog title */}
              <h3
                className="uppercase"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "14px",
                  fontWeight: 400,
                  letterSpacing: "0.56px",
                  color: "#2D2D2D",
                  lineHeight: "22.4px",
                }}
              >
                {post.title}
              </h3>

              {/* Read more link */}
              <a
                href={`/blogs/blog/${post.slug}`}
                className="inline-flex items-center gap-1 no-underline hover:opacity-70 transition-opacity group"
                style={{
                  marginTop: "14px",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "14px",
                  color: "#2D2D2D",
                  letterSpacing: "0.56px",
                }}
              >
                <span className="relative">
                  Read more
                  <span
                    className="absolute left-0 -bottom-0.5 w-0 h-px transition-all duration-300 group-hover:w-full"
                    style={{ backgroundColor: "#3B2A4A" }}
                  />
                </span>
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="flex justify-center mt-12">
        <a
          href="/blogs/news"
          className="inline-block uppercase transition-opacity duration-300 hover:opacity-80 no-underline"
          style={{
            backgroundColor: "#E6E6FA",
            color: "#2D2D2D",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "13px",
            letterSpacing: "2.34px",
            padding: "10.4px 28px",
            fontWeight: 400,
          }}
        >
          Discover all our stories
        </a>
      </div>
    </section>
  );
}
