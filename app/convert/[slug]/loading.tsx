export default function ConversionPageLoading() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--bg)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      role="status"
      aria-label="Loading converter"
    >
      <div
        style={{
          width: '40px',
          height: '40px',
          border: '3px solid var(--sf3)',
          borderTopColor: 'var(--ac)',
          borderRadius: '50%',
          animation: 'spin 0.8s linear infinite',
        }}
        aria-hidden="true"
      />
    </div>
  );
}