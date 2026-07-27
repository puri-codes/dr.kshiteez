'use client';

export function LoadingScreen() {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#ffffff',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
        <div
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '112px',
            height: '112px',
            borderRadius: '9999px',
            background: '#ffffff',
            boxShadow: '0 20px 60px rgba(26, 54, 232, 0.12)',
            border: '1px solid #f3f4f6',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '9999px',
              border: '1px solid rgba(26, 54, 232, 0.15)',
              animation: 'pulse 1.8s ease-in-out infinite',
            }}
          />
          <img
            src="/images/dr-kshiteez.png"
            alt="Dr. Kshiteez Puri — Orthopedic Surgeon Nepal"
            style={{
              width: '72px',
              height: '72px',
              objectFit: 'contain',
              position: 'relative',
              zIndex: 1,
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 'auto',
              width: '40px',
              height: '40px',
              borderRadius: '9999px',
              border: '3px solid #1a36e8',
              borderTopColor: 'transparent',
              animation: 'spin 0.8s linear infinite',
            }}
          />
        </div>
        <div style={{ textAlign: 'center' }}>
          <p
            style={{
              margin: 0,
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              color: '#6b7280',
            }}
          >
            Loading
          </p>
          <p style={{ margin: '8px 0 0', fontSize: '14px', color: '#9ca3af' }}>Preparing the site</p>
        </div>
      </div>
      <style jsx global>{`
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 0.35;
            transform: scale(1);
          }
          50% {
            opacity: 0.7;
            transform: scale(1.03);
          }
        }
      `}</style>
    </div>
  );
}
