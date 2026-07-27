'use client';

import React from 'react';
import Script from 'next/script';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    console.error('Fatal error:', error);
  }, [error]);

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="noindex, nofollow" />
        <title>Error — Dr. Kshiteez Puri</title>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-white text-[#171717] font-sans selection:bg-[#1a36e8] selection:text-white overflow-x-hidden">
        <Script
          id="tailwind-config"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              tailwind.config = {
                theme: {
                  extend: {
                    colors: {
                      brand: { blue: '#1a36e8', dark: '#171717', muted: '#666666', light: '#f4f5f7' }
                    },
                    fontFamily: { sans: ['Inter', 'sans-serif'] },
                    letterSpacing: { tighter: '-0.04em', tight: '-0.02em' }
                  }
                }
              }
            `,
          }}
        />
        <Script src="https://cdn.tailwindcss.com" strategy="beforeInteractive" />
        <section className="py-24 md:py-32 bg-white min-h-screen flex items-center">
          <div className="container mx-auto px-6 max-w-4xl text-center">
            <span
              className="text-[120px] md:text-[200px] font-bold text-[#1a36e8]/10 leading-none select-none block"
              aria-hidden="true"
            >
              500
            </span>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-medium text-[#171717] tracking-tight -mt-6 md:-mt-10 mb-6">
              Something Went Wrong
            </h1>
            <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed mb-10">
              A critical error occurred. Please try again or return home.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={reset}
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-black px-8 py-4 text-sm font-medium text-white transition-all duration-300 hover:bg-neutral-800 hover:scale-105"
              >
                Try Again
                <span className="h-2 w-2 rounded-full bg-white transition-transform duration-300 group-hover:scale-150" />
              </button>
              <a
                href="/"
                className="inline-flex items-center justify-center rounded-full border border-gray-200 bg-white px-8 py-4 text-sm font-medium text-gray-700 transition-colors hover:border-[#1a36e8]/25 hover:text-[#1a36e8]"
              >
                Return Home
              </a>
            </div>
          </div>
        </section>
      </body>
    </html>
  );
}
