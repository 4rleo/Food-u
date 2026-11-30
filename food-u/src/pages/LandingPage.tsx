import CtaBanner from "../components/landing/CtaBanner";

import Hero from "../components/landing/Hero";
import HowItWorks from "../components/landing/HowItWorks";
import PopularDishes from "../components/landing/PopularDishes";
import SiteFooter from "../components/landing/SiteFooter";
import SiteHeader from "../components/landing/SiteHeader";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#0E1B3D]">
      <SiteHeader />
      <main>
        <Hero />
        <div className="mt-20" />
        <PopularDishes />
        <HowItWorks />
        <CtaBanner />
      </main>
      <SiteFooter />
    </div>
  );
}
