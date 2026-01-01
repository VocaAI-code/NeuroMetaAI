import { useState } from "react";
import { Navbar } from "@/components/Landingpage/Navbar";
import { Hero } from "@/components/Landingpage/Hero";
import { Features } from "@/components/Landingpage/Features";
import { Pricing } from "@/components/Landingpage/Pricing";
import { FAQ } from "@/components/Landingpage/FAQ";
import { Footer } from "@/components/Landingpage/Footer";
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { MessageSquare, BarChart3, Mic, Globe, ArrowRight } from 'lucide-react';

const Index = () => {
  const [logoIcon, setLogoIcon] = useState("Sparkles");
  const [heroIcon, setHeroIcon] = useState("Sparkles");

  return (
    <main className="min-h-screen bg-background">
      <Navbar logoIcon={logoIcon} onLogoIconChange={setLogoIcon} />
      <Hero heroIcon={heroIcon} onHeroIconChange={setHeroIcon} />
      <Features />
      <Pricing />
      <FAQ />
      <Footer />
    </main>
  );
};

export default Index;