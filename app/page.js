import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import FeaturedSection from "@/components/FeaturedSection";
import AboutSection from "@/components/AboutSection";
import ProductGrid from "@/components/ProductGrid";
import TestimonialSection from "@/components/TestimonialSection";
import NewsletterBanner from "@/components/NewsletterBanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <FeaturedSection />
      <AboutSection />
      <TestimonialSection />
      <ProductGrid />
      <NewsletterBanner />
    </>
  );
}
