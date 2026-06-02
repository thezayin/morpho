'use client';

import React from 'react';
import type { JobStatus } from '../../../../../features/converter/domain/models/ConversionJob';
import { Badge } from '../atoms/Badge';
import { Spinner } from '../atoms/Spinner';

interface StatusBadgeProps {
  status: JobStatus;
  style?: React.CSSProperties;
}

const statusConfig: Record<JobStatus, { label: string; variant: 'default' | 'success' | 'error' | 'warning' | 'info' }> = {
  waiting: { label: 'Waiting', variant: 'default' },
  converting: { label: 'Converting', variant: 'info' },
  success: { label: 'Done', variant: 'success' },
  failed: { label: 'Failed', variant: 'error' },
};

export function StatusBadge({ status, style }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <Badge variant={config.variant} style={style}>
      {status === 'converting' && (
        <Spinner
          size={10}
          strokeWidth={2}
          color="currentColor"
          trackColor="transparent"
          style={{ marginRight: '2px' }}
        />
      )}
      {config.label}
    </Badge>
  );
}