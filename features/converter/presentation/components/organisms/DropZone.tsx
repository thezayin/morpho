'use client';

import React, { useCallback, useRef, useState } from 'react';
import { strings } from '../../../../../core/strings/en';
import { DROP_ZONE_FORMAT_BADGES } from '../../../../../features/converter/domain/models/ImageFormat';

interface DropZoneProps {
  // Single file mode
  onFileDropped: (file: File) => void;
  // Batch mode
  onFilesDropped: (files: File[]) => void;
  // Whether to accept multiple files
  multiple?: boolean;
}

export function DropZone({
  onFileDropped,
  onFilesDropped,
  multiple = false,
}: DropZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback(
    (files: FileList | File[]) => {
      const fileArray = Array.from(files).filter((f) =>
        f.type.startsWith('image/') ||
        f.name.toLowerCase().endsWith('.heic') ||
        f.name.toLowerCase().endsWith('.heif')
      );

      if (fileArray.length === 0) return;

      if (multiple) {
        onFilesDropped(fileArray);
      } else {
        onFileDropped(fileArray[0]);
      }
    },
    [multiple, onFileDropped, onFilesDropped]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    // Only fire if leaving the drop zone entirely
    // not when moving over child elements
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      if (e.dataTransfer.files.length > 0) {
        handleFiles(e.dataTransfer.files);
      }
    },
    [handleFiles]
  );

  const handleContainerClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleFileInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files.length > 0) {
        handleFiles(e.target.files);
        // Reset input so the same file can be re-selected
        e.target.value = '';
      }
    },
    [handleFiles]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        fileInputRef.current?.click();
      }
    },
    []
  );

  return (
    <div
      className={`uz${isDragging ? ' drag' : ''}`}
      onClick={handleContainerClick}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label="Upload image — click or drag and drop"
    >
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,.heic,.heif"
        multiple={multiple}
        onChange={handleFileInputChange}
        style={{ display: 'none' }}
        aria-hidden="true"
        tabIndex={-1}
      />

      {/* Upload icon */}
      <div className="uz-icon-wrap" aria-hidden="true">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--ac)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" y1="3" x2="12" y2="15" />
        </svg>
      </div>

      {/* Text content */}
      <p className="uz-title">
        {isDragging
          ? strings.dropZone.dragActive
          : strings.dropZone.title}
      </p>
      <p className="uz-hint">
        {strings.dropZone.hint}{' '}
        <b>{strings.dropZone.hintLink}</b>
        {' · '}
        {strings.dropZone.hintFormats}
      </p>

      {/* Format badges */}
      <div className="uz-formats" aria-hidden="true">
        {DROP_ZONE_FORMAT_BADGES.map((fmt) => (
          <span key={fmt} className="uzf">
            {fmt}
          </span>
        ))}
      </div>
    </div>
  );
}