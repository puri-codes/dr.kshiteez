import type { Metadata } from 'next';
import { ErrorScreen } from '../../../components/ErrorScreen';

export const metadata: Metadata = {
  title: 'Too many requests',
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <ErrorScreen
      code={429}
      title="Too many requests, please slow down."
      message="Too many requests came from your connection in a short time. Wait a minute, then try again."
    />
  );
}
