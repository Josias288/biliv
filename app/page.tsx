import { Suspense } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import CoverageSection from "@/components/CoverageSection";
import PricingSection from "@/components/PricingSection";
import ValuePropositionSection from "@/components/ValuePropositionSection";
import TrustStatsSection from "@/components/TrustStatsSection";
import SectorsSection from "@/components/SectorsSection";
import DiasporaSection from "@/components/DiasporaSection";
import TrackingSection from "@/components/TrackingSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import StickyWhatsAppBar from "@/components/StickyWhatsAppBar";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-white">
      <Header />
      <Suspense fallback={<SectionFallback className="h-[70vh]" />}>
        <HeroSection />
      </Suspense>
      <Suspense fallback={<SectionFallback className="h-[40vh]" />}>
        <ServicesSection />
      </Suspense>
      <Suspense fallback={<SectionFallback className="h-[32vh]" />}>
        <HowItWorksSection />
      </Suspense>
      <Suspense fallback={<SectionFallback className="h-[32vh]" />}>
        <CoverageSection />
      </Suspense>
      <Suspense fallback={<SectionFallback className="h-[34vh]" />}>
        <PricingSection />
      </Suspense>
      <Suspense fallback={<SectionFallback className="h-[34vh]" />}>
        <ValuePropositionSection />
      </Suspense>
      <Suspense fallback={<SectionFallback className="h-[26vh]" />}>
        <TrustStatsSection />
      </Suspense>
      <Suspense fallback={<SectionFallback className="h-[30vh]" />}>
        <SectorsSection />
      </Suspense>
      <Suspense fallback={<SectionFallback className="h-[34vh]" />}>
        <DiasporaSection />
      </Suspense>
      <Suspense fallback={<SectionFallback className="h-[30vh]" />}>
        <TrackingSection />
      </Suspense>
      <Suspense fallback={<SectionFallback className="h-[34vh]" />}>
        <TestimonialsSection />
      </Suspense>
      <Suspense fallback={<SectionFallback className="h-[34vh]" />}>
        <FaqSection />
      </Suspense>
      <Suspense fallback={<SectionFallback className="h-[30vh]" />}>
        <ContactSection />
      </Suspense>
      <Footer />
      <StickyWhatsAppBar />
    </main>
  );
}

function SectionFallback({ className }: { className: string }) {
  return <div className={`animate-pulse bg-[#FBFBFD] ${className}`} />;
}
