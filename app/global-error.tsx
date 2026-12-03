'use client';

import React from 'react';
import './globals.css';

// Replaces the whole layout, so it cannot use the navbar or the site fonts.
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  React.useEffect(() => {
    console.error('Fatal error:', error);
  }, [error]);

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="noindex, nofollow" />
        <title>Something went wrong | Dr. Kshiteez Puri</title>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
      </head>
      <body className="min-h-screen bg-white text-[#171717] font-sans selection:bg-[#1a36e8] selection:text-white">
        <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-16">
          <p className="mb-6 flex items-center gap-3 text-base font-medium text-gray-700">
            <span aria-hidden="true" className="h-px w-8 bg-[#1a36e8]" />
            Error 500
          </p>
          <h1 className="text-5xl md:text-6xl font-medium leading-[1.05] tracking-tight text-[#1a36e8]" style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>
            Something went wrong on our side.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-600">
            The site could not load. This is not caused by anything you did. Try again in a moment.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-2">
            <button
              type="button"
              onClick={reset}
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-black px-7 py-3 text-sm font-medium text-white hover:bg-neutral-800"
            >
              Try again
            </button>
            <a href="/" className="inline-flex min-h-12 items-center text-sm font-medium text-gray-700 underline underline-offset-4 hover:text-[#1a36e8]">
              Go to the home page
            </a>
            <a href="tel:+9779866366061" className="inline-flex min-h-12 items-center text-sm font-medium text-gray-700 underline underline-offset-4 hover:text-[#1a36e8]">
              Call +977 9866366061
            </a>
          </div>
          <p className="mt-10 max-w-xl text-sm leading-relaxed text-gray-500">
            Hurt and need help now? Please do not wait for this page. Call +977 9866366061 or go to your nearest emergency room.
          </p>
          {error.digest && <p className="mt-4 text-xs text-gray-400">Reference: {error.digest}</p>}
        </main>
      </body>
    </html>
  );
}
