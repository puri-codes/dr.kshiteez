import React from 'react';
import { ErrorPage } from '../../../components/ErrorPage';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Service Unavailable — Dr. Kshiteez Puri',
  description: 'The service is temporarily unavailable. Please try again later.',
  robots: { index: false, follow: false },
};

export default function UnavailablePage() {
  return (
    <ErrorPage
      code={503}
      title="Service Unavailable"
      message="We are currently performing maintenance or experiencing a temporary issue. Please check back shortly."
      description="Your patience is appreciated. If the issue persists, feel free to contact us."
    />
  );
}
