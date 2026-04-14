import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { DemoWorkbench } from "@/components/DemoWorkbench";
import { UseCasesSection } from "@/components/UseCasesSection";
import { VideoGallery } from "@/components/VideoGallery";
import { HowItWorks } from "@/components/HowItWorks";
import { FeaturesVisual } from "@/components/FeaturesVisual";
import { PricingCompact } from "@/components/PricingCompact";
import { LandingCta } from "@/components/LandingCta";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-full flex-col">
      <Navbar />
      <main className="flex flex-1 flex-col">
        <Hero />
        <DemoWorkbench />
        <UseCasesSection />
        <VideoGallery />
        <HowItWorks />
        <FeaturesVisual />
        <PricingCompact />
        <LandingCta />
      </main>
      <Footer />
    </div>
  );
}
