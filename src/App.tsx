import { useState } from "react";
import { AdvantagesSection } from "./components/AdvantagesSection";
import { AffiliateSection } from "./components/AffiliateSection";
import { ClientFeedbackSection } from "./components/ClientFeedbackSection";
import { CounterSection } from "./components/CounterSection";
import { CountriesSection } from "./components/CountriesSection";
import { FaqSection } from "./components/FaqSection";
import { FooterSection } from "./components/FooterSection";
import { GlobalGrowthSection } from "./components/GlobalGrowthSection";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { HowToUseSection } from "./components/HowToUseSection";
import { KeyFeaturesSection } from "./components/KeyFeaturesSection";
import { OurBlogsSection } from "./components/OurBlogsSection";
import { PaymentMethodsSection } from "./components/PaymentMethodsSection";
import { PaymentsSection } from "./components/PaymentsSection";
import { ServicesSection } from "./components/ServicesSection";
import { StorySection } from "./components/StorySection";
import { WhoCanBenefitSection } from "./components/WhoCanBenefitSection";
import { WhyChooseUsSection } from "./components/WhyChooseUsSection";
import { AuthModal } from "./components/ui/Shared";

export function App() {
  const [isLightMode, setIsLightMode] = useState(false);
  const [authMode, setAuthMode] = useState<"signin" | "signup" | null>(null);

  return (
    <div
      className={`min-h-screen w-full transition-colors duration-300 ${
        isLightMode ? "bg-[#111011] text-[#f7f2f2]" : "bg-black text-[#f7f2f2]"
      }`}
    >
      <Header
        isLightMode={isLightMode}
        onToggleTheme={() => setIsLightMode((prev) => !prev)}
        onOpenSignUp={() => setAuthMode("signup")}
      />

      <main>
        <HeroSection
          onOpenSignIn={() => setAuthMode("signin")}
          onOpenSignUp={() => setAuthMode("signup")}
        />
        <GlobalGrowthSection onGetInTouch={() => setAuthMode("signup")} />
        <CounterSection />
        <ServicesSection onSelectAction={() => setAuthMode("signup")} />
        <HowToUseSection onOpenSignUp={() => setAuthMode("signup")} />
        <PaymentMethodsSection onCreateAccount={() => setAuthMode("signup")} />
        <KeyFeaturesSection />
        <StorySection onOpenSignUp={() => setAuthMode("signup")} />
        <AdvantagesSection onBuyNow={() => setAuthMode("signup")} />
        <WhoCanBenefitSection onAction={() => setAuthMode("signup")} />
        <AffiliateSection onOpenSignUp={() => setAuthMode("signup")} />
        <WhyChooseUsSection />
        <KeyFeaturesSection id="key-features-2" />
        <ClientFeedbackSection />
        <CountriesSection />
        <FaqSection onContactUs={() => setAuthMode("signup")} />
        <OurBlogsSection onViewAllBlogs={() => setAuthMode("signup")} />
        <PaymentsSection />
      </main>

      <FooterSection onOpenSignUp={() => setAuthMode("signup")} />

      <AuthModal
        mode={authMode}
        onClose={() => setAuthMode(null)}
        onSwitchMode={(next) => setAuthMode(next)}
      />
    </div>
  );
}

export default App;
