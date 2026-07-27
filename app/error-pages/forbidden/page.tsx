import React from 'react';
import { ErrorPage } from '../../../components/ErrorPage';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Access Denied — Dr. Kshiteez Puri',
  description: 'You do not have permission to access this page.',
  robots: { index: false, follow: false },
};

export default function ForbiddenPage() {
  return (
    <ErrorPage
      code={403}
      title="Access Denied"
      message="You do not have permission to access this page. If you believe this is an error, please contact us."
    />
  );
}
