import type { Metadata } from 'next';
import { ErrorScreen } from '../../../components/ErrorScreen';

export const metadata: Metadata = {
  title: 'Page removed',
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <ErrorScreen
      code={410}
      title="This page has been removed."
      message="It was taken down on purpose and will not come back."
    />
  );
}
