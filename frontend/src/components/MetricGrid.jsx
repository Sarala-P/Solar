import { formatRupees, formatKw, formatTonnes } from '../utils/formatters.js';

function MetricCard({ label, value, sub, highlight, testId }) {
  return (
    <div
      data-testid={testId}
      style={{
        background: highlight ? '#fff8e6' : 'white',
        border: highlight ? '1px solid #f4b324' : '1px solid #eaeaea',
        borderRadius: 12,
        padding: 18,
      }}
    >
      <div style={{ fontSize: 12, color: '#6e6e6e', textTransform: 'uppercase', letterSpacing: 0.5 }}>
        {label}
      </div>
      <div style={{ fontSize: 22, fontWeight: 700, marginTop: 6, color: highlight ? '#a96d00' : '#1a1a1a' }}>
        {value}
      </div>
      {sub && <div style={{ fontSize: 13, color: '#6e6e6e', marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

export default function MetricGrid({ result }) {
  return (
    <div
      data-testid="metric-grid"
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: 14,
        marginBottom: 24,
      }}
    >
      <MetricCard testId="metric-system-size" label="System size" value={formatKw(result.systemSizeKw)} />
      <MetricCard testId="metric-install-cost" label="Installation cost" value={formatRupees(result.installCost)} />
      <MetricCard
        testId="metric-subsidy"
        label="MNRE subsidy"
        value={formatRupees(result.subsidyAmount)}
        sub={result.subsidyAmount > 0 ? 'PM Surya Ghar' : 'Not applicable'}
        highlight
      />
      <MetricCard testId="metric-net-cost" label="Net cost after subsidy" value={formatRupees(result.netCost)} />
      <MetricCard testId="metric-annual-savings" label="Annual savings" value={formatRupees(result.annualSavings)} />
      <MetricCard testId="metric-co2" label="CO2 offset / year" value={formatTonnes(result.co2OffsetKg)} sub="equivalent" />
    </div>
  );
}
