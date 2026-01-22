'use client';

import { Header } from '@/components/header';
import { ServicesSection } from '@/components/services-section';
import { ProductsSection } from '@/components/products-section';
import { ContactSection } from '@/components/contact-section';
import { Footer } from '@/components/footer';
import { HeroSection } from '@/components/hero-section';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <HeroSection />

      {/* Services Section */}
      <ServicesSection />

      {/* Products Section */}
      <ProductsSection />

      {/* Contact Section */}
      <ContactSection />

      {/* Footer */}
      <Footer />
    </div>
  );
}
