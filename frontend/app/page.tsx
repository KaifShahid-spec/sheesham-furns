import HeroSlider from "@/components/home/HeroSlider";
import CategoryTiles from "@/components/home/CategoryTiles";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import WhyChooseUs from "@/components/home/WhyChooseUs";

export default function Home() {
  return (
    <>
      <HeroSlider />
      <WhyChooseUs />
      <CategoryTiles />
      <FeaturedProducts />
    </>
  );
}