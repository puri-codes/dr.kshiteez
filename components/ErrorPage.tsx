'use client';

import React from 'react';
import Link from 'next/link';

interface ErrorPageProps {
  code: number;
  title: string;
  message: string;
  description?: string;
}

const navLinks = [
  { href: '/services', label: 'Services' },
  { href: '/conditions', label: 'Conditions' },
  { href: '/symptoms', label: 'Symptoms' },
  { href: '/recovery', label: 'Recovery' },
  { href: '/faq', label: 'FAQs' },
  { href: '/blogs', label: 'Blogs' },
];

export const ErrorPage: React.FC<ErrorPageProps> = ({ code, title, message, description }) => {
  return (
    <section className="py-24 md:py-32 bg-white min-h-[80vh] flex items-center">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <span
          className="text-[120px] md:text-[200px] font-bold text-[#1a36e8]/10 leading-none select-none block"
          aria-hidden="true"
        >
          {code}
        </span>
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-medium text-[#171717] tracking-tight -mt-6 md:-mt-10 mb-6">
          {title}
        </h1>
        <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed mb-6">
          {message}
        </p>
        {description && (
          <p className="text-sm text-gray-500 max-w-xl mx-auto mb-10">
            {description}
          </p>
        )}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Link
            href="/"
            className="group inline-flex items-center justify-center gap-3 rounded-full bg-black px-8 py-4 text-sm font-medium text-white transition-all duration-300 hover:bg-neutral-800 hover:scale-105"
          >
            Return Home
            <span className="h-2 w-2 rounded-full bg-white transition-transform duration-300 group-hover:scale-150" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full border border-gray-200 bg-white px-8 py-4 text-sm font-medium text-gray-700 transition-colors hover:border-[#1a36e8]/25 hover:text-[#1a36e8]"
          >
            Contact Us
          </Link>
        </div>

        <div className="border-t border-gray-100 pt-12">
          <p className="text-xs md:text-sm font-semibold text-gray-600 uppercase tracking-[0.14em] mb-6">
            Explore Orthopedic Resources
          </p>
          <nav className="flex flex-wrap justify-center gap-3" aria-label="Error page quick links">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:border-[#1a36e8]/25 hover:text-[#1a36e8] hover:bg-[#1a36e8]/5"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
};
