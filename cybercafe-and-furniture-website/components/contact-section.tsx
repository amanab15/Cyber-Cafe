'use client';

import React from "react"

import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { useState } from 'react';

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    business: 'cybercafe',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', business: 'cybercafe', message: '' });
    }, 3000);
  };

  return (
    <section id="contact" className="relative py-16 md:py-24 bg-gradient-to-b from-background to-blue-50">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 text-center space-y-4">
          <div className="inline-block bg-primary/10 px-4 py-2 rounded-full">
            <p className="text-sm font-bold text-primary">CONTACT US</p>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-primary">
            Get In Touch
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Have questions? We're here to help. Contact us for more information about our services and products.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Contact Information */}
          <div className="space-y-6">
            <a href="tel:9313946787" className="group rounded-2xl border border-white/50 bg-white/80 backdrop-blur-sm p-8 hover:shadow-2xl hover:border-primary hover:-translate-y-2 transition-all duration-300">
              <div className="mb-4 flex items-center gap-4">
                <div className="inline-flex rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 p-4 text-primary group-hover:bg-gradient-to-br group-hover:from-primary group-hover:to-accent group-hover:text-white transition-all duration-300 shadow-lg">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-primary text-lg">Phone</h3>
                  <p className="text-sm text-muted-foreground">Call us anytime</p>
                </div>
              </div>
              <p className="text-primary font-bold text-xl">9313946787</p>
            </a>

            <a href="mailto:luckytrading2026@gmail.com" className="group rounded-2xl border border-white/50 bg-white/80 backdrop-blur-sm p-8 hover:shadow-2xl hover:border-primary hover:-translate-y-2 transition-all duration-300">
              <div className="mb-4 flex items-center gap-4">
                <div className="inline-flex rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 p-4 text-primary group-hover:bg-gradient-to-br group-hover:from-primary group-hover:to-accent group-hover:text-white transition-all duration-300 shadow-lg">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-primary text-lg">Email</h3>
                  <p className="text-sm text-muted-foreground">Get in touch via email</p>
                </div>
              </div>
              <p className="text-primary font-bold text-lg break-all">luckytrading2026@gmail.com</p>
            </a>

            <div className="group rounded-2xl border border-white/50 bg-white/80 backdrop-blur-sm p-8 hover:shadow-2xl hover:border-primary hover:-translate-y-2 transition-all duration-300">
              <div className="mb-4 flex items-center gap-4">
                <div className="inline-flex rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 p-4 text-primary group-hover:bg-gradient-to-br group-hover:from-primary group-hover:to-accent group-hover:text-white transition-all duration-300 shadow-lg">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-primary text-lg">Location</h3>
                  <p className="text-sm text-muted-foreground">Visit our store</p>
                </div>
              </div>
              <p className="text-primary font-bold">Golwadi Darwaja Road</p>
              <p className="text-sm text-muted-foreground">Infront of Tirupati Complex</p>
            </div>

            <div className="group rounded-2xl border border-white/50 bg-white/80 backdrop-blur-sm p-8 hover:shadow-2xl hover:border-primary hover:-translate-y-2 transition-all duration-300">
              <div className="mb-4 flex items-center gap-4">
                <div className="inline-flex rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 p-4 text-primary group-hover:bg-gradient-to-br group-hover:from-primary group-hover:to-accent group-hover:text-white transition-all duration-300 shadow-lg">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-primary text-lg">Hours</h3>
                  <p className="text-sm text-muted-foreground">Open six days a week</p>
                </div>
              </div>
              <p className="text-sm text-foreground font-semibold">
                <span className="text-primary">Mon - Sat:</span> 9:00 AM - 8:00 PM
              </p>
              <p className="text-sm text-foreground font-semibold">
                <span className="text-primary">Sunday:</span> Closed
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-2xl border border-white/50 bg-white/80 backdrop-blur-sm p-8 hover:shadow-2xl transition-all duration-300">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-input bg-background px-4 py-2 text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-input bg-background px-4 py-2 text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-input bg-background px-4 py-2 text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  placeholder="+91-XXXXX-XXXXX"
                />
              </div>

              <div>
                <label htmlFor="business" className="block text-sm font-medium text-foreground mb-2">
                  Interest *
                </label>
                <select
                  id="business"
                  name="business"
                  value={formData.business}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-input bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <option value="cybercafe">Grahak Suraksha Kendra Services</option>
                  <option value="furniture">Lucky Trading Products</option>
                  <option value="both">Both Services</option>
                  <option value="other">Other Inquiry</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full rounded-lg border border-input bg-background px-4 py-2 text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  placeholder="Your message..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-gradient-to-r from-primary to-accent px-6 py-3 font-bold text-white hover:shadow-lg hover:scale-105 transition-all duration-300 transform"
              >
                {submitted ? '✓ Message Sent!' : 'Send Message'}
              </button>
              
              {submitted && (
                <p className="text-center text-sm text-green-600 font-medium">
                  Thank you! We'll get back to you soon.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
