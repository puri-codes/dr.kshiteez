import type { Metadata } from 'next';
import { ErrorScreen } from '../../../components/ErrorScreen';

export const metadata: Metadata = {
  title: 'Access denied',
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <ErrorScreen
      code={403}
      title="You don't have access to this page."
      message="This page is limited to authorized people."
    />
  );
}
