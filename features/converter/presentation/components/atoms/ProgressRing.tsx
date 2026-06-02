'use client';

import React from 'react';

interface ProgressRingProps {
  // Progress value 0-100
  progress: number;
  // Size of the SVG in pixels
  size?: number;
  // Stroke width
  strokeWidth?: number;
  // Color of the progress arc — defaults to accent
  color?: string;
  // Color of the background track
  trackColor?: string;
  // Whether to show the percentage label in the center
  showLabel?: boolean;
  style?: React.CSSProperties;
}

export function ProgressRing({
  progress,
  size = 72,
  strokeWidth = 4,
  color = 'var(--ac)',
  trackColor = 'var(--sf3)',
  showLabel = true,
  style,
}: ProgressRingProps) {
  const clampedProgress = Math.min(100, Math.max(0, progress));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clampedProgress / 100) * circumference;
  const center = size / 2;

  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        flexShrink: 0,
        ...style,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{ transform: 'rotate(-90deg)' }}
        aria-hidden="true"
      >
        {/* Background track */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        {/* Progress arc */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.08s linear' }}
        />
      </svg>

      {showLabel && (
        <div
          aria-label={`${clampedProgress}%`}
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'var(--fh)',
            fontSize: `${size * 0.19}px`,
            fontWeight: 700,
            color: 'var(--t1)',
          }}
        >
          {clampedProgress}%
        </div>
      )}
    </div>
  );
}