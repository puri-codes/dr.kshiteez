import type { Metadata } from 'next';
import Link from 'next/link';
import { ErrorScreen, primaryAction } from '../../../components/ErrorScreen';

export const metadata: Metadata = {
  title: 'Sign in required',
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <ErrorScreen
      code={401}
      title="This area is for the clinic team."
      message="Please sign in to see this page."
      actions={<Link href="/admin/login" className={primaryAction}>Sign in<span className="h-2 w-2 rounded-full bg-white" /></Link>}
    />
  );
}
