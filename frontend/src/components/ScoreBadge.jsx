export default function ScoreBadge({ score, tier }) {
  const t = (tier || '').toLowerCase();
  let color = '#6b7280';
  let bg = '#f1f5f9';
  let label = 'Cold';
  if (t === 'hot') { color = '#b91c1c'; bg = '#fee2e2'; label = 'Hot'; }
  else if (t === 'warm') { color = '#b45309'; bg = '#fef3c7'; label = 'Warm'; }
  return (
    <span
      data-testid="score-badge"
      data-tier={t}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '4px 10px',
        borderRadius: 999,
        background: bg,
        color,
        fontWeight: 700,
        fontSize: 12,
      }}
    >
      <span>{label}</span>
      <span style={{ opacity: 0.85 }}>{score}</span>
    </span>
  );
}

export function tierFor(score) {
  if (score >= 75) return 'hot';
  if (score >= 50) return 'warm';
  return 'cold';
}
