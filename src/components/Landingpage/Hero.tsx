import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { IconPicker, iconOptions } from "@/components/IconPicker";

interface HeroProps {
  heroIcon: string;
  onHeroIconChange: (iconName: string) => void;
}

export function Hero({ heroIcon, onHeroIconChange }: HeroProps) {
  const HeroIcon = iconOptions.find(i => i.name === heroIcon)?.icon || iconOptions[0].icon;

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-card/50 mb-8"
            >
              <HeroIcon className="h-4 w-4 text-primary" />
              <span className="text-sm text-muted-foreground">Next-gen AI assistant</span>
            </motion.div>

            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-medium leading-tight mb-6">
              <span className="block text-foreground">Think it.</span>
              <span className="block text-gradient">Create it.</span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg mx-auto lg:mx-0 mb-8">
              NeuroGride is a next generation AI assistant designed to understand, 
              create, and help you accomplish your best work with unmatched precision.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="group" asChild>
                <Link to="/dashboard">
                  Get Started Free
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button variant="outline" size="lg">
                Watch Demo
              </Button>
            </div>
          </motion.div>

          {/* Right Content - AI Visualization */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative hidden lg:block"
          >
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Glowing orb */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-64 h-64">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/30 to-primary/5 blur-2xl animate-float" />
                  <div className="absolute inset-8 rounded-full bg-gradient-to-br from-primary/40 to-primary/10 blur-xl animate-float" style={{ animationDelay: "0.5s" }} />
                  <div className="absolute inset-16 rounded-full bg-gradient-to-br from-primary/60 to-primary/20 blur-lg animate-float" style={{ animationDelay: "1s" }} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <IconPicker 
                      selectedIcon={heroIcon} 
                      onIconChange={onHeroIconChange}
                      size="lg"
                    />
                  </div>
                </div>
              </div>

              {/* Decorative rings */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-80 h-80 rounded-full border border-primary/20 animate-spin" style={{ animationDuration: "20s" }} />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-96 h-96 rounded-full border border-primary/10 animate-spin" style={{ animationDuration: "30s", animationDirection: "reverse" }} />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
