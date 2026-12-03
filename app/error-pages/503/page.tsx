import type { Metadata } from 'next';
import { ErrorScreen } from '../../../components/ErrorScreen';

export const metadata: Metadata = {
  title: 'Temporarily unavailable',
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <ErrorScreen
      code={503}
      title="We'll be back shortly."
      message="The site is temporarily down for maintenance or is too busy. Please try again in a few minutes."
    />
  );
}
