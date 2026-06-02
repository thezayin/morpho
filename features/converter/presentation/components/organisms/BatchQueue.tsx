'use client';

import { strings } from '../../../../../core/strings/en';
import type { ConversionJob } from '../../../../../features/converter/domain/models/ConversionJob';
import type { OutputFormat } from '../../../../../features/converter/domain/models/ImageFormat';
import { Button } from '../atoms/Button';
import { JobCard } from './JobCard';

interface BatchQueueProps {
  jobs: ConversionJob[];
  targetFormat: OutputFormat;
  isAvifSupported: boolean | null;
  isConverting: boolean;
  onRemoveJob: (jobId: string) => void;
  onClearAll: () => void;
  onFormatChanged: (format: OutputFormat) => void;
  onConvertBatch: () => void;
}

export function BatchQueue({
  jobs,
  targetFormat,
  isAvifSupported,
  isConverting,
  onRemoveJob,
  onClearAll,
  onFormatChanged,
  onConvertBatch,
}: BatchQueueProps) {
  const waitingCount = jobs.filter((j) => j.status === 'waiting').length;
  const successCount = jobs.filter((j) => j.status === 'success').length;
  const failedCount = jobs.filter((j) => j.status === 'failed').length;
  const hasResults = successCount > 0 || failedCount > 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>

      {/* Global status summary */}
      {hasResults && (
        <div
          style={{
            padding: '10px 14px',
            background: 'var(--sf2)',
            border: '1px solid var(--br)',
            borderRadius: 'var(--r1)',
            fontSize: '13px',
            color: 'var(--t2)',
            display: 'flex',
            gap: '16px',
            flexWrap: 'wrap',
          }}
          role="status"
          aria-live="polite"
        >
          {successCount > 0 && (
            <span style={{ color: 'var(--ok)' }}>
              ✓ {successCount} converted
            </span>
          )}
          {failedCount > 0 && (
            <span style={{ color: '#ef4444' }}>
              ✗ {failedCount} failed
            </span>
          )}
          {waitingCount > 0 && (
            <span>{waitingCount} waiting</span>
          )}
        </div>
      )}

      {/* Job list */}
      <div
        style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
        role="list"
        aria-label="Conversion queue"
      >
        {jobs.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            isDisabled={isConverting}
            onRemove={() => onRemoveJob(job.id)}
          />
        ))}
      </div>

      {/* Actions row */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          marginTop: '4px',
        }}
      >
        {/* Convert all button */}
        {waitingCount > 0 && (
          <Button
            variant="primary"
            fullWidth
            isLoading={isConverting}
            disabled={isConverting}
            onClick={onConvertBatch}
          >
            {isConverting
              ? strings.formatSelector.convertingButton
              : `Convert ${waitingCount} image${waitingCount !== 1 ? 's' : ''} →`}
          </Button>
        )}

        {/* Clear all button */}
        {!isConverting && jobs.length > 0 && (
          <button
            className="rst-btn"
            onClick={onClearAll}
            style={{ marginTop: '0' }}
          >
            Clear all
          </button>
        )}
      </div>
    </div>
  );
}