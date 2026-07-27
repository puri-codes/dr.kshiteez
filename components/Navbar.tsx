'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

const Menu = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>
  </svg>
);

const X = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
  </svg>
);

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/#home' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Conditions', href: '/conditions' },
    { name: 'Experience', href: '/experience' },
    { name: 'Blogs', href: '/blogs' },
    { name: 'FAQs', href: '/faq' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header 
      className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl transition-all duration-200 ${
        isScrolled ? 'py-2' : 'py-4'
      }`}
    >
      <div className="bg-white/80 backdrop-blur-md border border-gray-100 shadow-sm rounded-full px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <a href="/#home" className="flex flex-shrink-0 items-center">
          <Image
            src="/images/dr-kshiteez.png"
            alt="Dr. Kshiteez Puri — Orthopedic Surgeon Nepal"
            width={132}
            height={40}
            sizes="(max-width: 768px) 110px, 132px"
            className="h-8 w-auto object-contain"
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium text-gray-600 hover:text-[#1a36e8] transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Empty div for flex spacing on desktop, or mobile menu toggle */}
        <div className="hidden md:block w-[74px]"></div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-gray-800 p-1"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav Dropdown */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full mt-2 bg-white border border-gray-100 shadow-lg rounded-2xl p-4 flex flex-col space-y-4 md:hidden">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-base font-medium text-gray-800 hover:text-[#1a36e8] px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};
