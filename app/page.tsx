import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SocialProof } from "@/components/SocialProof";
import { FeatureGrid } from "@/components/FeatureGrid";
import { Solutions } from "@/components/Solutions";
import { PerformanceMetrics } from "@/components/PerformanceMetrics";
import { WorkflowSteps } from "@/components/WorkflowSteps";
import { Integrations } from "@/components/Integrations";
import { Testimonials } from "@/components/Testimonials";
import { Pricing } from "@/components/Pricing";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-full flex-col">
      <Navbar />
      <main className="flex flex-1 flex-col">
        <Hero />
        <SocialProof />
        <FeatureGrid />
        <Solutions />
        <PerformanceMetrics />
        <WorkflowSteps />
        <Integrations />
        <Testimonials />
        <Pricing />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
