import { formatRupees, formatKw } from '../utils/formatters.js';

export default function HeroBanner({ monthlySavings, systemSizeKw, paybackYears, city, state }) {
  return (
    <div
      data-testid="hero-banner"
      style={{
        background: 'linear-gradient(135deg, #14532d 0%, #1f7a4d 100%)',
        color: 'white',
        padding: '40px 28px',
        borderRadius: 16,
        marginBottom: 24,
        boxShadow: '0 8px 30px rgba(20,83,45,0.25)',
      }}
    >
      <div style={{ fontSize: 14, opacity: 0.85, letterSpacing: 1, textTransform: 'uppercase' }}>
        You could save
      </div>
      <div
        data-testid="hero-savings"
        style={{ fontSize: 56, fontWeight: 800, marginTop: 8, letterSpacing: '-1px' }}
      >
        {formatRupees(monthlySavings)}<span style={{ fontSize: 22, fontWeight: 500, opacity: 0.85 }}> / month</span>
      </div>
      <div style={{ display: 'flex', gap: 28, marginTop: 22, flexWrap: 'wrap', fontSize: 14 }}>
        <div>
          <div style={{ opacity: 0.75 }}>System size</div>
          <div style={{ fontWeight: 700, fontSize: 18 }}>{formatKw(systemSizeKw)}</div>
        </div>
        <div>
          <div style={{ opacity: 0.75 }}>Payback</div>
          <div style={{ fontWeight: 700, fontSize: 18 }}>{paybackYears} years</div>
        </div>
        <div>
          <div style={{ opacity: 0.75 }}>Location</div>
          <div style={{ fontWeight: 700, fontSize: 18 }}>{city}{state ? `, ${state}` : ''}</div>
        </div>
      </div>
    </div>
  );
}
