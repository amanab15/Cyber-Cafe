'use client';

import { QRCodeComponent } from '@/components/qr-code';
import { Phone, Mail, MapPin, ChevronDown } from 'lucide-react';

export function HeroSection() {
  const scrollToServices = () => {
    const element = document.getElementById('services');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary via-accent to-background pt-20 pb-32 md:pt-32 md:pb-48">
      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-accent/20 to-transparent rounded-full blur-3xl -mr-48 -mt-48 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-primary/10 to-transparent rounded-full blur-3xl -ml-48 -mb-48 animate-pulse delay-700"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:gap-16">
          {/* Left Column - Grahak Suraksha Kendra */}
          <div className="flex flex-col justify-center gap-8 transform transition-all hover:scale-105 duration-300">
            <div className="space-y-3">
              <div className="inline-block bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                <p className="text-sm font-semibold text-white">🏢 Government Services</p>
              </div>
              <h1 className="text-5xl md:text-6xl font-black text-white leading-tight text-balance">
                Grahak Suraksha Kendra
              </h1>
              <p className="text-xl font-semibold text-blue-100">
                Document Services You Can Trust
              </p>
            </div>
            
            <p className="text-base text-blue-50 leading-relaxed max-w-lg">
              Your complete solution for government documents, Aadhar, PAN, Passport, and all official paperwork. Fast, reliable, and authentic services at your doorstep.
            </p>

            {/* Contact Info Cards */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-4 py-3 rounded-lg border border-white/20 hover:bg-white/20 transition-all">
                <Phone className="h-5 w-5 text-white flex-shrink-0" />
                <span className="text-white font-semibold">9313946787</span>
              </div>
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-4 py-3 rounded-lg border border-white/20 hover:bg-white/20 transition-all">
                <Mail className="h-5 w-5 text-white flex-shrink-0" />
                <span className="text-white font-semibold">luckytrading2026@gmail.com</span>
              </div>
            </div>

            <button 
              onClick={scrollToServices}
              className="w-fit rounded-lg bg-white px-8 py-3 font-bold text-primary hover:bg-blue-50 hover:shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              Explore Our Services
            </button>
          </div>

          {/* Right Column - Lucky Trading + QR Code */}
          <div className="flex flex-col justify-center gap-8">
            <div className="grid grid-cols-1 gap-6">
              {/* Lucky Trading Card */}
              <div className="bg-gradient-to-br from-white/95 to-blue-50/95 backdrop-blur-sm p-8 rounded-2xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                <div className="space-y-3 mb-6">
                  <div className="inline-block bg-primary/10 px-4 py-2 rounded-full">
                    <p className="text-sm font-semibold text-primary">🛍️ Furniture & Hardware</p>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-black text-primary">
                    Lucky Trading
                  </h2>
                  <p className="text-lg font-semibold text-accent">
                    Premium Quality Products
                  </p>
                </div>
                
                <p className="text-gray-700 leading-relaxed mb-6">
                  Doors, Windows, Hardware, and Plastic Products. Premium quality at competitive prices with fast delivery.
                </p>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-gray-800 hover:text-primary transition-colors">
                    <MapPin className="h-5 w-5 flex-shrink-0 text-primary" />
                    <span className="font-semibold">Golwadi Darwaja rd, Infront of Tirupati Complex</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-800 hover:text-primary transition-colors">
                    <Phone className="h-5 w-5 flex-shrink-0 text-primary" />
                    <span className="font-semibold">9313946787</span>
                  </div>
                </div>

                <button className="w-full rounded-lg bg-primary px-6 py-2 font-bold text-white hover:bg-blue-700 transition-all duration-300">
                  View Products
                </button>
              </div>

              {/* QR Code Card */}
              <div className="bg-gradient-to-br from-white/95 to-blue-50/95 backdrop-blur-sm p-8 rounded-2xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300">
                <div className="text-center space-y-4">
                  <h3 className="text-xl font-bold text-primary">Scan to Visit Website</h3>
                  <div className="flex justify-center">
                    <QRCodeComponent />
                  </div>
                  <p className="text-sm text-gray-600">Quick access to all our services</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="h-6 w-6 text-white/50" />
        </div>
      </div>
    </section>
  );
}
