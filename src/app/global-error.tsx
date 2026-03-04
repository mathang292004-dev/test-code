'use client';

const GlobalError = ({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) => (
  <html lang="en">
    <body>
      <div
        style={{
          display: 'flex',
          minHeight: '100vh',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1rem',
          textAlign: 'center',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <h1 style={{ fontSize: '2rem', fontWeight: 500, color: '#313166' }}>
          Something went wrong
        </h1>
        <p style={{ marginTop: '1rem', color: '#313166aa', maxWidth: '28rem' }}>
          A critical error occurred. Please try again.
        </p>
        {error.digest && (
          <p style={{ marginTop: '0.5rem', fontSize: '0.875rem', color: '#31316666' }}>
            Error ID: {error.digest}
          </p>
        )}
        <button
          type="button"
          onClick={reset}
          style={{
            marginTop: '2rem',
            padding: '0.75rem 2rem',
            borderRadius: '9999px',
            backgroundColor: '#313166',
            color: '#fff',
            border: 'none',
            cursor: 'pointer',
            fontSize: '1rem',
          }}
        >
          Try again
        </button>
      </div>
    </body>
  </html>
);

export default GlobalError;
