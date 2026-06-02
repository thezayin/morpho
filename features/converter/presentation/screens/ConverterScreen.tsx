'use client';

import { strings } from '../../../../core/strings/en';
import { BatchProgress } from '../components//organisms/BatchProgress';
import { BatchQueue } from '../components//organisms/BatchQueue';
import { ConvertingProgress } from '../components//organisms/ConvertingProgress';
import { DropZone } from '../components//organisms/DropZone';
import { FormatRow } from '../components//organisms/FormatRow';
import { SuccessDownload } from '../components//organisms/SuccessDownload';
import { Button } from '../components/atoms/Button';
import { useConverter } from '../useConverter';

export function ConverterScreen() {
  const {
    // Mode
    mode,
    onSetMode,

    // Single file state
    singleStatus,
    selectedFile,
    convertedBlobUrl,
    errorMessage,

    // Batch state
    batchStatus,
    jobs,

    // Shared
    targetFormat,
    quality,
    isAvifSupported,

    // Single file actions
    onFileDropped,
    onRemoveFile,
    onFormatChanged,
    onQualityChanged,
    onReset,
    onConvertClicked,

    // Batch actions
    onFilesDropped,
    onRemoveJob,
    onClearAll,
    onConvertBatch,
  } = useConverter();

  const isConverting =
    singleStatus === 'converting' || batchStatus === 'converting';

  return (
    <div
      className="card-wrap"
      style={{ position: 'relative' }}
    >
      {/* Decorative ring behind the card */}
      <div className="card-ring" aria-hidden="true" />

      {/* Main card */}
      <div className="card">
        {/* Mode toggle — single vs batch */}
        <div
          style={{
            display: 'flex',
            gap: '4px',
            marginBottom: '20px',
            background: 'var(--sf2)',
            border: '1px solid var(--br)',
            borderRadius: 'var(--r1)',
            padding: '3px',
          }}
          role="tablist"
          aria-label="Conversion mode"
        >
          <button
            role="tab"
            aria-selected={mode === 'single'}
            onClick={() => onSetMode('single')}
            style={{
              flex: 1,
              padding: '7px 12px',
              borderRadius: '8px',
              border: 'none',
              background: mode === 'single' ? 'var(--sf)' : 'transparent',
              color: mode === 'single' ? 'var(--t1)' : 'var(--t3)',
              fontFamily: 'var(--fb)',
              fontSize: '13px',
              fontWeight: mode === 'single' ? 500 : 400,
              cursor: 'pointer',
              transition: 'all 0.2s',
              boxShadow:
                mode === 'single'
                  ? '0 1px 3px rgba(0,0,0,0.15)'
                  : 'none',
            }}
          >
            Single
          </button>
          <button
            role="tab"
            aria-selected={mode === 'batch'}
            onClick={() => onSetMode('batch')}
            style={{
              flex: 1,
              padding: '7px 12px',
              borderRadius: '8px',
              border: 'none',
              background: mode === 'batch' ? 'var(--sf)' : 'transparent',
              color: mode === 'batch' ? 'var(--t1)' : 'var(--t3)',
              fontFamily: 'var(--fb)',
              fontSize: '13px',
              fontWeight: mode === 'batch' ? 500 : 400,
              cursor: 'pointer',
              transition: 'all 0.2s',
              boxShadow:
                mode === 'batch'
                  ? '0 1px 3px rgba(0,0,0,0.15)'
                  : 'none',
            }}
          >
            Batch
          </button>
        </div>

        {/* ── SINGLE FILE MODE ── */}
        {mode === 'single' && (
          <>
            {/* Idle — show drop zone */}
            {singleStatus === 'idle' && (
              <DropZone
                onFileDropped={onFileDropped}
                onFilesDropped={(files: File[]) => onFileDropped(files[0])}
                multiple={false}
              />
            )}

            {/* File selected — show format row and convert button */}
            {singleStatus === 'file_selected' && selectedFile && (
              <>
                {errorMessage && (
                  <div
                    role="alert"
                    style={{
                      padding: '12px 14px',
                      background: 'rgba(220,38,38,0.08)',
                      border: '1px solid rgba(220,38,38,0.25)',
                      borderRadius: 'var(--r1)',
                      color: '#ef4444',
                      fontSize: '13px',
                      fontWeight: 500,
                      textAlign: 'center',
                      marginBottom: '12px',
                    }}
                  >
                    {errorMessage}
                  </div>
                )}

                <FormatRow
                  file={selectedFile}
                  targetFormat={targetFormat}
                  quality={quality}
                  isAvifSupported={isAvifSupported}
                  isDisabled={false}
                  onFormatChanged={onFormatChanged}
                  onQualityChanged={onQualityChanged}
                  onRemoveFile={onRemoveFile}
                />

                <Button
                  variant="primary"
                  fullWidth
                  style={{ marginTop: '12px' }}
                  onClick={onConvertClicked}
                >
                  {strings.formatSelector.convertButton}
                </Button>
              </>
            )}

            {/* Converting */}
            {singleStatus === 'converting' && <ConvertingProgress />}

            {/* Success */}
            {singleStatus === 'success' &&
              convertedBlobUrl &&
              selectedFile && (
                <SuccessDownload
                  blobUrl={convertedBlobUrl}
                  originalFile={selectedFile}
                  targetFormat={targetFormat}
                  onReset={onReset}
                />
              )}
          </>
        )}

        {/* ── BATCH MODE ── */}
        {mode === 'batch' && (
          <>
            {/* Idle — no files yet */}
            {batchStatus === 'idle' && (
              <DropZone
                onFileDropped={(file: File) => onFilesDropped([file])}                onFilesDropped={onFilesDropped}
                multiple={true}
              />
            )}

            {/* Configuring — files added, not yet converting */}
            {batchStatus === 'configuring' && (
              <BatchQueue
                jobs={jobs}
                targetFormat={targetFormat}
                isAvifSupported={isAvifSupported}
                isConverting={false}
                onRemoveJob={onRemoveJob}
                onClearAll={onClearAll}
                onFormatChanged={onFormatChanged}
                onConvertBatch={onConvertBatch}
              />
            )}

            {/* Converting */}
            {batchStatus === 'converting' && (
              <>
                <BatchProgress jobs={jobs} />
                <BatchQueue
                  jobs={jobs}
                  targetFormat={targetFormat}
                  isAvifSupported={isAvifSupported}
                  isConverting={true}
                  onRemoveJob={onRemoveJob}
                  onClearAll={onClearAll}
                  onFormatChanged={onFormatChanged}
                  onConvertBatch={onConvertBatch}
                />
              </>
            )}

            {/* Complete */}
            {batchStatus === 'complete' && (
              <>
                <BatchQueue
                  jobs={jobs}
                  targetFormat={targetFormat}
                  isAvifSupported={isAvifSupported}
                  isConverting={false}
                  onRemoveJob={onRemoveJob}
                  onClearAll={onClearAll}
                  onFormatChanged={onFormatChanged}
                  onConvertBatch={onConvertBatch}
                />
                <button
                  className="rst-btn"
                  onClick={onClearAll}
                  style={{ marginTop: '8px' }}
                >
                  Convert another batch
                </button>
              </>
            )}
          </>
        )}
      </div>

      {/* Format pills and stats below the card */}
      <div className="fmt-pills" aria-hidden="true">
        {['PNG', 'JPG', 'WebP', 'AVIF', 'GIF', 'TIFF', 'ICO', 'PDF'].map(
          (fmt) => (
            <span key={fmt} className="fmt-pill">
              {fmt}
            </span>
          )
        )}
      </div>

      <div className="trust-row">
        <div className="trust-item">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--ok)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
          {strings.trust.noUpload}
        </div>
        <div className="trust-sep" aria-hidden="true" />
        <div className="trust-item">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--ok)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
          {strings.trust.noQualityLoss}
        </div>
        <div className="trust-sep" aria-hidden="true" />
        <div className="trust-item">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--ok)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
          {strings.trust.free}
        </div>
      </div>

      <div className="stats-row" aria-label="Morpho statistics">
        <div className="stat">
          <p className="stat-n">{strings.stats.conversions.value}</p>
          <p className="stat-l">{strings.stats.conversions.label}</p>
        </div>
        <div className="stat">
          <p className="stat-n">{strings.stats.speed.value}</p>
          <p className="stat-l">{strings.stats.speed.label}</p>
        </div>
        <div className="stat">
          <p className="stat-n">{strings.stats.privacy.value}</p>
          <p className="stat-l">{strings.stats.privacy.label}</p>
        </div>
      </div>
    </div>
  );
}