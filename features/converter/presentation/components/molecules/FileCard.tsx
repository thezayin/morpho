'use client';

import { formatBytes } from '../../../../../core/utils/formatBytes';

interface FileCardProps {
  file: File;
  isDisabled?: boolean;
  onRemove: () => void;
}

export function FileCard({ file, isDisabled = false, onRemove }: FileCardProps) {
  const fileExt = file.name.split('.').pop()?.toUpperCase() ?? 'FILE';

  return (
    <div className="fib">
      {/* File type icon */}
      <div className="fib-ic">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--ac)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <polyline points="21 15 16 10 5 21" />
        </svg>
      </div>

      {/* File info */}
      <div className="fib-info">
        <p className="fib-name" title={file.name}>
          {file.name}
        </p>
        <p className="fib-meta">
          {formatBytes(file.size)} · {fileExt}
        </p>
      </div>

      {/* Remove button */}
      <button
        className="fib-rm"
        onClick={onRemove}
        disabled={isDisabled}
        aria-disabled={isDisabled}
        aria-label={`Remove ${file.name}`}
        style={{
          opacity: isDisabled ? 0.4 : 1,
          cursor: isDisabled ? 'not-allowed' : 'pointer',
        }}
      >
        <svg
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </div>
  );
}