import HeroSection from "@/components/pages/home/HeroSection";
import TrustedSection from "@/components/pages/home/TrustedSection";
import FeaturesSection from "@/components/pages/home/FeaturesSection";
import SmartFeaturesSection from "@/components/pages/home/SmartFeaturesSection";
import BuilderPreviewSection from "@/components/pages/home/BuilderPreviewSection";
import TemplatesSection from "@/components/pages/home/TemplatesSection";
import IntegrationsSection from "@/components/pages/home/IntegrationsSection";
import TestimonialsSection from "@/components/pages/home/TestimonialsSection";
import PricingSection from "@/components/pages/home/PricingSection";
import FAQSection from "@/components/pages/home/FAQSection";
import CTASection from "@/components/pages/home/CTASection";

export default function Home() {
  return (
    <div className="home-page">
      <style>{`
        .home-page h1[class] { font-size: clamp(2.15rem, 5vw, 3.5rem) !important; line-height: 1.1; }
        .home-page h2[class] { font-size: clamp(1.65rem, 3.6vw, 2.25rem) !important; line-height: 1.18; }
        .home-page h3[class] { font-size: clamp(1.25rem, 2vw, 1.45rem) !important; }
        .home-page [class*="text-6xl"] { font-size: clamp(2.75rem, 5vw, 3.5rem) !important; }
        .home-page [class*="text-5xl"] { font-size: clamp(2.4rem, 4.5vw, 3rem) !important; }
        .home-page [class*="text-4xl"] { font-size: clamp(1.9rem, 3.8vw, 2.25rem) !important; }
        .home-page [class*="text-3xl"] { font-size: clamp(1.7rem, 2.8vw, 1.9rem) !important; }
        .home-page [class*="text-2xl"] { font-size: 1.4rem !important; }
        .home-page [class*="text-xl"] { font-size: 1.2rem !important; }
        .home-page [class*="text-lg"] { font-size: 1.0625rem !important; }
        .home-page [class*="text-base"] { font-size: 0.97rem !important; }
        .home-page [class*="rounded-2xl"][class*="border"][class*="shadow"],
        .home-page [class*="rounded-3xl"][class*="border"][class*="shadow"] {
          transition: border-color 220ms ease, box-shadow 220ms ease;
        }
        @media (hover: hover) {
          .home-page [class*="rounded-2xl"][class*="border"][class*="shadow"]:hover,
          .home-page [class*="rounded-3xl"][class*="border"][class*="shadow"]:hover {
            border-color: rgba(99, 102, 241, 0.35) !important;
            box-shadow: 0 18px 42px -28px rgba(15, 23, 42, 0.42), 0 8px 20px -14px rgba(79, 70, 229, 0.2) !important;
          }
        }
      `}</style>
      <HeroSection />

      <TrustedSection />

      <FeaturesSection />

      <SmartFeaturesSection />

      <BuilderPreviewSection />

      <TemplatesSection />

      <IntegrationsSection />

      <TestimonialsSection />

      <PricingSection />

      <FAQSection />

      <CTASection />
    </div>
  );
}
