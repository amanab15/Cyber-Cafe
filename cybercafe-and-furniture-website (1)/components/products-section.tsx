'use client';

import { Lock, AppWindow as Window, Wrench, Droplet } from 'lucide-react';

const products = [
  {
    icon: Lock,
    title: 'Doors',
    description: 'High-quality wooden and metal doors for residential and commercial spaces. Durable, secure, and stylish options available.',
    features: ['Wooden Doors', 'Metal Doors', 'Steel Frames', 'Custom Designs']
  },
  {
    icon: Window,
    title: 'Windows',
    description: 'Premium windows with modern designs. Weather-resistant and noise-reducing options for ultimate comfort.',
    features: ['Aluminum Windows', 'Wooden Windows', 'Glass Options', 'Custom Sizes']
  },
  {
    icon: Wrench,
    title: 'Hardware',
    description: 'Complete range of door and window hardware including locks, handles, hinges, and fixtures.',
    features: ['Locks & Keys', 'Handles', 'Hinges', 'Accessories']
  },
  {
    icon: Droplet,
    title: 'Plastic Products',
    description: 'Durable plastic drums and containers for storage and industrial use. Weather-resistant and long-lasting.',
    features: ['Storage Drums', 'Containers', 'Industrial Use', 'Bulk Orders']
  },
];

export function ProductsSection() {
  return (
    <section id="products" className="relative py-16 md:py-24 bg-gradient-to-b from-blue-50 to-background">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 text-center space-y-4">
          <div className="inline-block bg-primary/10 px-4 py-2 rounded-full">
            <p className="text-sm font-bold text-primary">PRODUCTS</p>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-primary">
            Lucky Trading Products
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Premium quality doors, windows, hardware, and plastic products for all your construction and storage needs
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => {
            const Icon = product.icon;
            return (
              <div
                key={index}
                className="group relative rounded-2xl border border-white/50 bg-white/80 backdrop-blur-sm p-8 transition-all duration-300 hover:shadow-2xl hover:border-primary hover:-translate-y-2 hover:bg-gradient-to-br hover:from-white hover:to-blue-50 overflow-hidden"
              >
                <div className="mb-6 inline-flex rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 p-4 text-primary group-hover:bg-gradient-to-br group-hover:from-primary group-hover:to-accent group-hover:text-white transition-all duration-300 shadow-lg group-hover:shadow-xl">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mb-3 text-lg font-bold text-primary group-hover:text-accent transition-colors">
                  {product.title}
                </h3>
                <p className="mb-4 text-sm text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
                <div className="space-y-3">
                  <p className="text-xs font-bold text-primary/70 uppercase tracking-wide">Available Options:</p>
                  <ul className="space-y-2">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="text-xs text-foreground flex items-center font-medium">
                        <span className="mr-3 h-2 w-2 rounded-full bg-gradient-to-r from-primary to-accent"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-4 h-1 w-0 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-300"></div>
              </div>
            );
          })}
        </div>

        {/* Features & Highlights */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl bg-gradient-to-br from-white/90 to-blue-50/90 backdrop-blur-sm p-8 border border-white/50 hover:shadow-lg transition-all duration-300">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                <span className="text-2xl">⭐</span>
              </div>
              <h4 className="font-bold text-primary text-lg">Premium Quality</h4>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              All products are sourced from trusted manufacturers ensuring durability and reliability for years
            </p>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-white/90 to-blue-50/90 backdrop-blur-sm p-8 border border-white/50 hover:shadow-lg transition-all duration-300">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                <span className="text-2xl">💰</span>
              </div>
              <h4 className="font-bold text-primary text-lg">Best Pricing</h4>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Competitive rates with bulk discounts. We offer market-leading prices without quality compromise
            </p>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-white/90 to-blue-50/90 backdrop-blur-sm p-8 border border-white/50 hover:shadow-lg transition-all duration-300">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                <span className="text-2xl">🚚</span>
              </div>
              <h4 className="font-bold text-primary text-lg">Fast Delivery</h4>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Quick delivery across region. Custom orders welcome with flexible payment and delivery terms
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <a href="#contact" className="inline-block rounded-xl bg-gradient-to-r from-primary to-accent px-8 py-4 font-bold text-white hover:shadow-lg hover:scale-105 transition-all duration-300 transform">
            Request Product Details
          </a>
        </div>
      </div>
    </section>
  );
}
