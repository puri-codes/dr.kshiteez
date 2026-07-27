'use client';

import React, { useEffect, useState } from 'react';
import { LoadingScreen } from './LoadingScreen';

type AppShellGateProps = {
  children: React.ReactNode;
};

export function AppShellGate({ children }: AppShellGateProps) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const waitForAssets = async () => {
      try {
        if (document.fonts?.ready) {
          await document.fonts.ready;
        }
      } catch {
        // Fonts are a nice-to-have; continue even if the API fails.
      }

      const markReady = () => {
        if (!cancelled) setReady(true);
      };

      if (document.readyState === 'complete') {
        markReady();
        return;
      }

      window.addEventListener('load', markReady, { once: true });
    };

    waitForAssets();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      {!ready ? <LoadingScreen /> : null}
      <div
        aria-hidden={!ready}
        style={{
          visibility: ready ? 'visible' : 'hidden',
          pointerEvents: ready ? 'auto' : 'none',
          height: ready ? 'auto' : 0,
          overflow: ready ? 'visible' : 'hidden',
        }}
      >
        {children}
      </div>
    </>
  );
}
