'use client';

import { formatBytes } from '../../../../../core/utils/formatBytes';
import type { ConversionJob } from '../../../../../features/converter/domain/models/ConversionJob';
import { OutputFormatExtensions, OutputFormatLabels } from '../../../../../features/converter/domain/models/ImageFormat';
import { StatusBadge } from '../molecules/StatusBadge';

interface JobCardProps {
  job: ConversionJob;
  isDisabled?: boolean;
  onRemove: () => void;
}

export function JobCard({ job, isDisabled = false, onRemove }: JobCardProps) {
  const fileExt = job.file.name.split('.').pop()?.toUpperCase() ?? 'FILE';
  const formatLabel = OutputFormatLabels[job.targetFormat];
  const formatExt = OutputFormatExtensions[job.targetFormat];
  const downloadName = `${job.file.name.replace(/\.[^/.]+$/, '') || 'morpho-converted'}.${formatExt}`;

  return (
    <div
      role="listitem"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '10px 12px',
        background: 'var(--sf2)',
        border: '1px solid var(--br)',
        borderRadius: 'var(--r1)',
        transition: 'border-color 0.2s',
      }}
    >
      {/* File icon */}
      <div
        style={{
          width: '32px',
          height: '32px',
          background: 'var(--acg)',
          border: '1px solid rgba(255,77,26,0.2)',
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
        aria-hidden="true"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--ac)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <polyline points="21 15 16 10 5 21" />
        </svg>
      </div>

      {/* File info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <p
          style={{
            fontSize: '12.5px',
            fontWeight: 500,
            color: 'var(--t1)',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            marginBottom: '2px',
          }}
          title={job.file.name}
        >
          {job.file.name}
        </p>
        <p style={{ fontSize: '11px', color: 'var(--t3)' }}>
          {formatBytes(job.file.size)} · {fileExt} → {formatLabel}
        </p>

        {/* Error message */}
        {job.status === 'failed' && job.errorMessage && (
          <p
            style={{
              fontSize: '11px',
              color: '#ef4444',
              marginTop: '3px',
            }}
            role="alert"
          >
            {job.errorMessage}
          </p>
        )}
      </div>

      {/* Status badge */}
      <StatusBadge status={job.status} />

      {/* Download button — only shown on success */}
      {job.status === 'success' && job.resultUrl && (
        <a
          href={job.resultUrl}
          download={downloadName}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '28px',
            height: '28px',
            background: 'var(--okg)',
            border: '1px solid rgba(22,163,74,0.25)',
            borderRadius: '7px',
            color: 'var(--ok)',
            flexShrink: 0,
            transition: 'background 0.2s',
            textDecoration: 'none',
          }}
          aria-label={`Download ${downloadName}`}
          title={`Download ${downloadName}`}
        >
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
        </a>
      )}

      {/* Remove button — hidden while converting */}
      {job.status !== 'converting' && (
        <button
          className="fib-rm"
          onClick={onRemove}
          disabled={isDisabled}
          aria-disabled={isDisabled}
          aria-label={`Remove ${job.file.name}`}
          style={{
            opacity: isDisabled ? 0.4 : 1,
            cursor: isDisabled ? 'not-allowed' : 'pointer',
          }}
        >
          <svg
            width="12"
            height="12"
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
      )}
    </div>
  );
}