'use client';

import Link from 'next/link';
import { Facebook, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid gap-8 py-12 md:grid-cols-4">
          {/* Business Info */}
          <div>
            <h3 className="mb-4 text-lg font-bold">Grahak Suraksha Kendra</h3>
            <p className="mb-4 text-sm text-blue-100">
              Your trusted provider of government document services and solutions.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <a href="tel:9313946787" className="hover:text-white transition-colors">9313946787</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <a href="mailto:luckytrading2026@gmail.com" className="hover:text-white transition-colors">luckytrading2026@gmail.com</a>
              </div>
            </div>
          </div>

          {/* Lucky Trading Info */}
          <div>
            <h3 className="mb-4 text-lg font-bold">Lucky Trading</h3>
            <p className="mb-4 text-sm text-blue-100">
              Premium furniture and hardware solutions for your needs.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <a href="tel:9313946787" className="hover:text-white transition-colors">9313946787</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <a href="mailto:luckytrading2026@gmail.com" className="hover:text-white transition-colors">luckytrading2026@gmail.com</a>
              </div>
            </div>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="mb-4 font-semibold">Services</h4>
            <ul className="space-y-2 text-sm text-blue-100">
              <li>
                <Link href="#services" className="hover:text-white transition-colors">
                  Aadhar & PAN Services
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-white transition-colors">
                  Government Forms
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-white transition-colors">
                  Passport Assistance
                </Link>
              </li>
              <li>
                <Link href="#products" className="hover:text-white transition-colors">
                  Doors & Windows
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-sm text-blue-100">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="#products" className="hover:text-white transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Media & Bottom */}
        <div className="border-t border-blue-400 py-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            {/* Social Links */}
            <div className="flex gap-6">
              <a href="#" className="text-blue-100 hover:text-white transition-colors" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-blue-100 hover:text-white transition-colors" aria-label="Twitter">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-blue-100 hover:text-white transition-colors" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="mailto:info@grahaksuraksha.com" className="text-blue-100 hover:text-white transition-colors" aria-label="Email">
                <Mail className="h-5 w-5" />
              </a>
            </div>

            {/* Copyright */}
            <p className="text-center text-sm text-blue-100">
              © {currentYear} Grahak Suraksha Kendra & Lucky Trading. All rights reserved.
            </p>
          </div>
        </div>

        {/* Location Bar */}
        <div className="border-t border-blue-400 py-6">
          <div className="flex items-center justify-center gap-2 text-sm text-blue-100">
            <MapPin className="h-4 w-4" />
            <span>Visit us at: Golwadi Darwaja rd, Infront of Tirupati Complex</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
