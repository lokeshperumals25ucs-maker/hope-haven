import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import FacilitiesSection from "@/components/FacilitiesSection";
import GallerySection from "@/components/GallerySection";
import NewsSection from "@/components/NewsSection";
import DonationSection from "@/components/DonationSection";
import DonationScanner from "@/components/DonationScanner";
import VolunteerSection from "@/components/VolunteerSection";
import CourierSection from "@/components/CourierSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import DonationForm from "@/components/DonationForm";
import Login from "@/pages/Login";

const Index = () => {
  const [isDonationFormOpen, setIsDonationFormOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setIsLoggedIn(!!session?.user);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => {
      setIsLoggedIn(!!session?.user);
    });
    return () => subscription.unsubscribe();
  }, []);

  // Show loading while checking auth
  if (isLoggedIn === null) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Not logged in → show login page
  if (!isLoggedIn) {
    return <Login />;
  }

  return (
    <div className="min-h-screen bg-background confetti-bg">
      <Header onDonateClick={() => setIsDonationFormOpen(true)} />
      <main>
        <HeroSection onDonateClick={() => setIsDonationFormOpen(true)} />
        <ServicesSection />
        <FacilitiesSection />
        <GallerySection />
        <NewsSection />
        <DonationSection onDonateClick={() => setIsDonationFormOpen(true)} />
        <DonationScanner />
        <VolunteerSection />
        <CourierSection />
        <ContactSection />
      </main>
      <Footer />
      <DonationForm open={isDonationFormOpen} onOpenChange={setIsDonationFormOpen} />
    </div>
  );
};

export default Index;
