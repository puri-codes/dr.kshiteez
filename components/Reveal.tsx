'use client';

import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
}

const OFFSETS: Record<NonNullable<RevealProps['direction']>, { x: string; y: string }> = {
  up: { x: '0px', y: '16px' },
  down: { x: '0px', y: '-16px' },
  left: { x: '16px', y: '0px' },
  right: { x: '-16px', y: '0px' },
  none: { x: '0px', y: '0px' },
};

export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}) => {
  const { ref, isVisible } = useScrollReveal();
  const offset = OFFSETS[direction] ?? OFFSETS.up;

  const style = {
    '--reveal-x': offset.x,
    '--reveal-y': offset.y,
    transitionDelay: `${Math.min(delay, 400)}ms`,
  } as React.CSSProperties;

  return (
    <div
      ref={ref}
      style={style}
      data-visible={isVisible}
      className={`reveal ${className}`}
    >
      {children}
    </div>
  );
};
