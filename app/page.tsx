import { Navbar } from "@/components/Navbar";
import { HeroDemoBackdrop } from "@/components/HeroDemoBackdrop";
import { Hero } from "@/components/Hero";
import { DemoWorkbench } from "@/components/DemoWorkbench";
import { TrustMetrics } from "@/components/TrustMetrics";
import { UseCasesSection } from "@/components/UseCasesSection";
import { VideoGallery } from "@/components/VideoGallery";
import { VideoTestimonials } from "@/components/VideoTestimonials";
import { HowItWorks } from "@/components/HowItWorks";
import { FeaturesVisual } from "@/components/FeaturesVisual";
import { BlogPreview } from "@/components/BlogPreview";
import { PricingCompact } from "@/components/PricingCompact";
import { LandingCta } from "@/components/LandingCta";
import { LiveActivityStrip } from "@/components/LiveActivityStrip";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-full flex-col">
      <Navbar />
      <main className="relative flex flex-1 flex-col">
        <div className="relative isolate overflow-x-hidden">
          <HeroDemoBackdrop />
          <Hero />
          <DemoWorkbench />
        </div>
        <TrustMetrics />
        <UseCasesSection />
        <VideoGallery />
        <VideoTestimonials />
        <HowItWorks />
        <FeaturesVisual />
        <BlogPreview />
        <PricingCompact />
        <LandingCta />
        <LiveActivityStrip />
      </main>
      <Footer />
    </div>
  );
}
