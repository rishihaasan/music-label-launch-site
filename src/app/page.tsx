import {
  AboutSection,
  FeaturedVideosSection,
  Footer,
  HeroSection,
  LatestReleaseSection,
  MerchSection,
  NewsletterSection,
  TopNav,
  TourSection,
} from "@/components/home";

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <TopNav />
      <HeroSection />
      <LatestReleaseSection />
      <FeaturedVideosSection />
      <TourSection />
      <MerchSection />
      <NewsletterSection />
      <AboutSection />
      <Footer />
    </main>
  );
}
