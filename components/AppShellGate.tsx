'use client';

import React from 'react';

type AppShellGateProps = {
  children: React.ReactNode;
};

/**
 * Previously this hid the whole page behind a full-screen loader until
 * window `load`, which delayed first paint and content for crawlers.
 * Fonts use `display=swap` and the page is server-rendered, so content
 * now renders immediately.
 */
export function AppShellGate({ children }: AppShellGateProps) {
  return <>{children}</>;
}
