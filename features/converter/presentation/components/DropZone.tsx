'use client';

import { useState, useRef } from 'react';
import { DROP_ZONE_FORMAT_BADGES } from '../../domain/models/ImageFormat';

interface DropZoneProps {
  onFileDropped: (file: File) => void;
}

export function DropZone({ onFileDropped }: DropZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFileDropped(e.dataTransfer.files[0]);
    }
  };

  const handleBoxClick = () => {
    fileInputRef.current?.click();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      fileInputRef.current?.click();
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileDropped(e.target.files[0]);
      // Reset so selecting the same file twice still fires onChange
      e.target.value = '';
    }
  };

  return (
    <div
      className={`uz ${isDragging ? 'drag' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleBoxClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label="Upload an image file"
      style={{ cursor: 'pointer' }}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileInputChange}
        accept="image/*,.heic,.heif"
        style={{ display: 'none' }}
      />

      <div className="uz-icon-wrap">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--ac)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
          <polyline points="17 8 12 3 7 8"/>
          <line x1="12" y1="3" x2="12" y2="15"/>
        </svg>
      </div>

      <p className="uz-title">Drop your image here</p>
      <p className="uz-hint">or <b>click to browse</b> &nbsp;·&nbsp; Any image format</p>

      <div className="uz-formats">
        {DROP_ZONE_FORMAT_BADGES.map(fmt => (
          <span key={fmt} className="uzf">{fmt}</span>
        ))}
      </div>
    </div>
  );
}