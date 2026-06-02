'use client';

import type { ConversionJob } from '../../../../../features/converter/domain/models/ConversionJob';
import { ProgressRing } from '../atoms/ProgressRing';

interface BatchProgressProps {
  jobs: ConversionJob[];
}

export function BatchProgress({ jobs }: BatchProgressProps) {
  const total = jobs.length;
  const completed = jobs.filter(
    (j) => j.status === 'success' || j.status === 'failed'
  ).length;
  const successCount = jobs.filter((j) => j.status === 'success').length;
  const failedCount = jobs.filter((j) => j.status === 'failed').length;

  const overallProgress = total > 0 ? Math.round((completed / total) * 100) : 0;

  // Find the currently converting job
  const activeJob = jobs.find((j) => j.status === 'converting');

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '20px 0',
        textAlign: 'center',
        gap: '16px',
      }}
      role="status"
      aria-live="polite"
      aria-label={`Converting ${completed} of ${total} images`}
    >
      {/* Overall progress ring */}
      <ProgressRing
        progress={overallProgress}
        size={80}
        strokeWidth={5}
      />

      {/* Status text */}
      <div>
        <p
          style={{
            fontFamily: 'var(--fh)',
            fontSize: '16px',
            fontWeight: 700,
            color: 'var(--t1)',
            marginBottom: '4px',
          }}
        >
          Converting {completed} of {total}
        </p>

        {activeJob && (
          <p
            style={{
              fontSize: '12px',
              color: 'var(--t3)',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              maxWidth: '280px',
            }}
            aria-hidden="true"
          >
            {activeJob.file.name}
          </p>
        )}
      </div>

      {/* Mini stats */}
      {(successCount > 0 || failedCount > 0) && (
        <div
          style={{
            display: 'flex',
            gap: '16px',
            fontSize: '12px',
          }}
          aria-hidden="true"
        >
          {successCount > 0 && (
            <span style={{ color: 'var(--ok)' }}>
              ✓ {successCount} done
            </span>
          )}
          {failedCount > 0 && (
            <span style={{ color: '#ef4444' }}>
              ✗ {failedCount} failed
            </span>
          )}
        </div>
      )}
    </div>
  );
}