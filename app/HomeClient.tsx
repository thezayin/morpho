'use client';

import React from 'react';
import { useConverter } from '../features/converter/presentation/useConverter';
import { FormatsMatrix } from '../features/landing/presentation/components/FormatsMatrix';

export function HomeClient() {
  const { onFormatChanged } = useConverter();
  return <FormatsMatrix onFormatChanged={onFormatChanged} />;
}