import { formatRupees } from '../utils/formatters.js';

const MIN = 500;
const MAX = 50000;
const STEP = 500;

export default function StepBill({ value, onChange, error }) {
  return (
    <div data-testid="step-bill">
      <h2 style={{ marginTop: 0 }}>How much do you spend on power each month?</h2>
      <div
        data-testid="bill-display"
        style={{
          fontSize: 56,
          fontWeight: 700,
          color: '#1f7a4d',
          textAlign: 'center',
          margin: '24px 0',
        }}
      >
        {formatRupees(value)}
      </div>
      <input
        type="range"
        min={MIN}
        max={MAX}
        step={STEP}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ width: '100%' }}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', color: '#6e6e6e', fontSize: 13, marginTop: 8 }}>
        <span>{formatRupees(MIN)}</span>
        <span>{formatRupees(MAX)}</span>
      </div>
      {error && <div className="error-text">{error}</div>}
      <p className="helper-text">Drag the slider to match your average monthly electricity bill.</p>
    </div>
  );
}
