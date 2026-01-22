'use client';

import { FileText, FileCheck, Camera, DollarSign, Printer, Stamp as Stamps } from 'lucide-react';

const services = [
  {
    icon: FileText,
    title: 'Aadhar Card',
    description: 'Complete Aadhar registration and verification assistance'
  },
  {
    icon: DollarSign,
    title: 'PAN Card',
    description: 'Quick and reliable PAN card application services'
  },
  {
    icon: FileCheck,
    title: 'Chutni Card',
    description: 'Chutni card registration and document processing'
  },
  {
    icon: Printer,
    title: 'P.F Services',
    description: 'Provident Fund account assistance and guidance'
  },
  {
    icon: Stamps,
    title: 'Lamination',
    description: 'Professional document lamination services'
  },
  {
    icon: FileCheck,
    title: 'Government Forms',
    description: 'Government form filling and submission support'
  },
  {
    icon: Camera,
    title: 'Passport Services',
    description: 'Passport application and documentation help'
  },
  {
    icon: Camera,
    title: 'Passport Photos',
    description: 'Professional passport-sized photo capture'
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="relative py-16 md:py-24 bg-gradient-to-b from-background to-blue-50">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 text-center space-y-4">
          <div className="inline-block bg-primary/10 px-4 py-2 rounded-full">
            <p className="text-sm font-bold text-primary">SERVICES</p>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-primary">
            Grahak Suraksha Kendra Services
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Comprehensive government document and certification services designed to meet all your official needs with speed and accuracy.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group relative rounded-2xl border border-white/50 bg-white/80 backdrop-blur-sm p-8 transition-all duration-300 hover:shadow-2xl hover:border-primary hover:-translate-y-2 hover:bg-gradient-to-br hover:from-white hover:to-blue-50"
              >
                <div className="mb-6 inline-flex rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 p-4 text-primary group-hover:bg-gradient-to-br group-hover:from-primary group-hover:to-accent group-hover:text-white transition-all duration-300 shadow-lg group-hover:shadow-xl">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mb-3 text-lg font-bold text-primary group-hover:text-accent transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
                <div className="mt-4 h-1 w-0 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-300"></div>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <a href="#contact" className="inline-block rounded-xl bg-gradient-to-r from-primary to-accent px-8 py-4 font-bold text-white hover:shadow-lg hover:scale-105 transition-all duration-300 transform">
            Get Services Now
          </a>
        </div>
      </div>
    </section>
  );
}
