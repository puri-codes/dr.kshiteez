'use client';

import React from 'react';
import { ErrorScreen, primaryAction, textAction } from '../components/ErrorScreen';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  React.useEffect(() => {
    console.error('Unhandled error:', error);
  }, [error]);

  return (
    <ErrorScreen
      code={500}
      title="Something went wrong on our side."
      message="The page could not load. This is not caused by anything you did."
      note="Try again in a moment. If it keeps happening, call or message the clinic and mention the reference below."
      reference={error.digest}
      actions={
        <>
          <button type="button" onClick={reset} className={primaryAction}>
            Try again
            <span className="h-2 w-2 rounded-full bg-white transition-transform duration-300 group-hover:scale-150" />
          </button>
          <a href="/" className={textAction}>Go to the home page</a>
        </>
      }
    />
  );
}
