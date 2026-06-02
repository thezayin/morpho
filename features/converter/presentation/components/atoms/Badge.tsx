'use client';

import React from 'react';

export type BadgeVariant = 'default' | 'success' | 'error' | 'warning' | 'info';

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

const variantStyles: Record<BadgeVariant, React.CSSProperties> = {
  default: {
    background: 'var(--sf3)',
    color: 'var(--t2)',
    border: '1px solid var(--br)',
  },
  success: {
    background: 'var(--okg)',
    color: 'var(--ok)',
    border: '1px solid rgba(22,163,74,0.25)',
  },
  error: {
    background: 'rgba(220,38,38,0.1)',
    color: '#ef4444',
    border: '1px solid rgba(220,38,38,0.25)',
  },
  warning: {
    background: 'rgba(234,179,8,0.1)',
    color: '#ca8a04',
    border: '1px solid rgba(234,179,8,0.25)',
  },
  info: {
    background: 'rgba(59,130,246,0.1)',
    color: '#3b82f6',
    border: '1px solid rgba(59,130,246,0.25)',
  },
};

export function Badge({
  variant = 'default',
  children,
  style,
}: BadgeProps) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
        padding: '2px 8px',
        borderRadius: '100px',
        fontSize: '11px',
        fontWeight: 500,
        letterSpacing: '0.3px',
        whiteSpace: 'nowrap',
        ...variantStyles[variant],
        ...style,
      }}
    >
      {children}
    </span>
  );
}