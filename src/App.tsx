import AnnouncementBar from "./components/AnnouncementBar";
import Navbar from "./components/Navbar";
import HeroSlideshow from "./components/HeroSlideshow";
import StoriesRow from "./components/StoriesRow";
import ExploreSection from "./components/ExploreSection";
import VideoReelsSection from "./components/VideoReelsSection";
import ProductGridSection, {
  newestEditionProducts,
  bestsellersProducts,
  exclusiveProducts,
} from "./components/ProductGridSection";
import BlogSection from "./components/BlogSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FAF0E6" }}>
      <AnnouncementBar />
      <Navbar />
      <HeroSlideshow />
      <StoriesRow />
      <ExploreSection />
      <VideoReelsSection />
      <ProductGridSection
        title="OUR NEWEST EDITION"
        products={newestEditionProducts}
        viewAllHref="/collections/new-collection"
      />
      <ProductGridSection
        title="Swtantra Bestsellers"
        products={bestsellersProducts}
        viewAllHref="/collections/bestsellers"
      />
      <ProductGridSection
        title="Exclusive Items"
        products={exclusiveProducts}
        viewAllHref="/collections/exclusive"
      />
      <BlogSection />
      <Footer />
    </div>
  );
}
