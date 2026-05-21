export default function LoadingScreen({ city, state }) {
  return (
    <div
      data-testid="loading-screen"
      style={{
        minHeight: '70vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: 24,
      }}
    >
      <style>{`
        @keyframes solar-pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.15); opacity: 0.6; }
        }
        @keyframes solar-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .solar-orb {
          width: 96px;
          height: 96px;
          border-radius: 50%;
          background: radial-gradient(circle at 30% 30%, #ffd86b, #f59e0b);
          box-shadow: 0 0 60px 10px rgba(245, 158, 11, 0.45);
          animation: solar-pulse 1.6s ease-in-out infinite;
          margin-bottom: 28px;
        }
        .solar-ring {
          width: 140px;
          height: 140px;
          border: 3px solid #1f7a4d;
          border-top-color: transparent;
          border-radius: 50%;
          position: absolute;
          animation: solar-spin 1.8s linear infinite;
        }
      `}</style>
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', height: 140 }}>
        <div className="solar-ring" />
        <div className="solar-orb" />
      </div>
      <h2 style={{ marginTop: 24, color: '#1f7a4d' }}>
        Analyzing solar potential for {city || 'your city'}{state ? `, ${state}` : ''}…
      </h2>
      <p style={{ color: '#6e6e6e', maxWidth: 420 }}>
        Calculating your system size, expected returns, and government subsidies. This will only take a moment.
      </p>
    </div>
  );
}
