import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import ScrollAnimations from "@/components/ScrollAnimations";
import SuperbikeHero from "@/components/SuperbikeHero";
import BikeLineup from "@/components/BikeLineup";
import { ModelMarquee, PowerAtAGlance } from "@/components/ModelMarqueeAndSpecs";
import { CompareStrip, EMITeaser, FlipCardBookingForm } from "@/components/ShowroomInteractionSections";
import { FloatingNavbar, FloatingWhatsAppButton } from "@/components/GlobalNavigationWidgets";
import EngineeringTech from "@/components/EngineeringTech";
import ConfiguratorExperience from "@/components/ConfiguratorExperience";
import HeritageTimeline from "@/components/HeritageTimeline";
import YamahaFooter from "@/components/YamahaFooter";

export default function Home() {
  return (
    <SmoothScrollProvider>
      <main className="min-h-screen bg-white text-[#0C2B4E]">
        {/* Global Floating Glass Nav & WhatsApp Actions */}
        <FloatingNavbar />
        <FloatingWhatsAppButton />

        {/* 1. Superbike Hero Section (Exact recreation design kept 100% intact) */}
        <SuperbikeHero />

        {/* 2. Yamaha Showroom Blueprint: 3D Tilt Cards Lineup */}
        <BikeLineup />

        {/* 3. Model Marquee */}
        <ModelMarquee />

        {/* 4. Power At A Glance (3D rotating perspective panel) */}
        <PowerAtAGlance />

        {/* 5. Compare Strip (Two dropdowns + instant matchup) */}
        <CompareStrip />

        {/* 6. EMI Teaser & Loan Calculator */}
        <EMITeaser />

        {/* 7. Book A Test Ride (3D Flip-card Form) */}
        <FlipCardBookingForm />

        {/* 8. Engineering & Racing Architecture */}
        <EngineeringTech />

        {/* 9. Configurator & Acoustic Rev Studio */}
        <ConfiguratorExperience />

        {/* 10. Motorsport Bloodline & Heritage */}
        <HeritageTimeline />

        {/* 11. Yamaha Footer */}
        <YamahaFooter />
      </main>
      {/* GSAP ScrollTrigger animations — mounted after main so all section DOM nodes exist */}
      <ScrollAnimations />
    </SmoothScrollProvider>
  );
}
