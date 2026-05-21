import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { formatRupees } from '../utils/formatters.js';

function yAxisFormatter(value) {
  const abs = Math.abs(value);
  if (abs >= 10000000) return `Rs ${(value / 10000000).toFixed(1)}Cr`;
  if (abs >= 100000) return `Rs ${(value / 100000).toFixed(1)}L`;
  if (abs >= 1000) return `Rs ${(value / 1000).toFixed(0)}k`;
  return `Rs ${value}`;
}

function findPaybackYear(projection) {
  for (const p of projection) {
    if (p.netPosition >= 0) return p.year;
  }
  return null;
}

export default function ProjectionChart({ projection, netCost }) {
  const data = projection.map((p) => ({
    year: p.year,
    cumulativeSavings: p.cumulativeSavings,
    netPosition: p.netPosition,
  }));
  const paybackYear = findPaybackYear(projection);
  const total25 = projection.length > 0 ? projection[projection.length - 1].cumulativeSavings : 0;

  return (
    <div data-testid="projection-chart">
      <div style={{ width: '100%', height: 360, background: 'white', borderRadius: 12, padding: 16, border: '1px solid #eaeaea' }}>
        <ResponsiveContainer>
          <LineChart data={data} margin={{ top: 20, right: 30, left: 10, bottom: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#eaeaea" />
            <XAxis dataKey="year" tick={{ fontSize: 12 }} label={{ value: 'Year', position: 'insideBottom', offset: -5, fontSize: 12 }} />
            <YAxis tickFormatter={yAxisFormatter} tick={{ fontSize: 12 }} />
            <Tooltip formatter={(v) => formatRupees(v)} labelFormatter={(l) => `Year ${l}`} />
            <Legend wrapperStyle={{ fontSize: 13 }} />
            <ReferenceLine y={0} stroke="#888" strokeDasharray="4 4" />
            {paybackYear && (
              <ReferenceLine
                x={paybackYear}
                stroke="#1f7a4d"
                strokeDasharray="2 4"
                label={{ value: `Break-even Yr ${paybackYear}`, position: 'top', fill: '#1f7a4d', fontSize: 12, fontWeight: 600 }}
              />
            )}
            <Line type="monotone" dataKey="cumulativeSavings" stroke="#1f7a4d" strokeWidth={2.5} dot={false} name="Cumulative savings" />
            <Line type="monotone" dataKey="netPosition" stroke="#2563eb" strokeWidth={2.5} dot={false} name="Net position" />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div style={{ textAlign: 'center', marginTop: 18 }}>
        <div style={{ fontSize: 13, color: '#6e6e6e' }}>Total 25 year savings</div>
        <div style={{ fontSize: 32, fontWeight: 800, color: '#1f7a4d', marginTop: 4 }}>
          {formatRupees(total25)}
        </div>
      </div>
    </div>
  );
}
