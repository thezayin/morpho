export default function Loading() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--bg)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      aria-label="Loading Morpho"
      role="status"
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '20px',
        }}
      >
        {/* Animated logo dot */}
        <div
          style={{
            fontFamily: 'var(--fh)',
            fontSize: '28px',
            fontWeight: 900,
            color: 'var(--t1)',
            letterSpacing: '-0.5px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}
          aria-hidden="true"
        >
          Morpho
          <span
            style={{
              width: '8px',
              height: '8px',
              background: 'var(--ac)',
              borderRadius: '50%',
              display: 'inline-block',
              animation: 'breathe 1.2s ease-in-out infinite',
            }}
          />
        </div>

        <p
          style={{
            fontSize: '13px',
            color: 'var(--t3)',
            letterSpacing: '0.3px',
          }}
        >
          Loading...
        </p>
      </div>
    </div>
  );
}