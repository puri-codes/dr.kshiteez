import React from 'react';
import { ErrorPage } from '../../../components/ErrorPage';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Content Removed — Dr. Kshiteez Puri',
  description: 'This content has been permanently removed.',
  robots: { index: false, follow: false },
};

export default function GonePage() {
  return (
    <ErrorPage
      code={410}
      title="Content Removed"
      message="This content has been intentionally and permanently removed."
      description="Search engines have been notified that this page should be removed from their index."
    />
  );
}
