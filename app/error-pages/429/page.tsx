import React from 'react';
import { ErrorPage } from '../../../components/ErrorPage';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Too Many Requests — Dr. Kshiteez Puri',
  description: 'You have sent too many requests. Please wait and try again.',
  robots: { index: false, follow: false },
};

export default function RateLimitedPage() {
  return (
    <ErrorPage
      code={429}
      title="Too Many Requests"
      message="You have sent too many requests in a short period. Please wait a moment before trying again."
      description="This limit helps us maintain performance and security for all users."
    />
  );
}
