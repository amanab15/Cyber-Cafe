'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="sticky top-0 z-50 w-full bg-gradient-to-r from-primary/95 to-accent/95 backdrop-blur-md border-b border-white/10 shadow-lg">
      <nav className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Section */}
          <div className="flex items-center gap-8">
            <Link href="/" className="flex flex-col gap-0.5 hover:scale-105 transition-transform">
              <div className="text-2xl font-black text-white">
                Grahak Suraksha
              </div>
              <div className="text-xs font-bold text-blue-100">
                & Lucky Trading
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden gap-8 md:flex">
            <Link
              href="#services"
              className="text-sm font-bold text-white transition-all hover:text-blue-100 hover:scale-110"
            >
              Cybercafe Services
            </Link>
            <Link
              href="#products"
              className="text-sm font-bold text-white transition-all hover:text-blue-100 hover:scale-110"
            >
              Furniture & Hardware
            </Link>
            <Link
              href="#contact"
              className="text-sm font-bold text-white transition-all hover:text-blue-100 hover:scale-110"
            >
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-white hover:text-blue-100 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="mt-4 flex flex-col gap-3 md:hidden bg-primary/20 backdrop-blur-sm rounded-lg p-4 border border-white/10">
            <Link
              href="#services"
              className="rounded-md px-3 py-2 text-sm font-bold text-white hover:bg-white/20 transition-all"
              onClick={() => setIsOpen(false)}
            >
              Cybercafe Services
            </Link>
            <Link
              href="#products"
              className="rounded-md px-3 py-2 text-sm font-bold text-white hover:bg-white/20 transition-all"
              onClick={() => setIsOpen(false)}
            >
              Furniture & Hardware
            </Link>
            <Link
              href="#contact"
              className="rounded-md px-3 py-2 text-sm font-bold text-white hover:bg-white/20 transition-all"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
