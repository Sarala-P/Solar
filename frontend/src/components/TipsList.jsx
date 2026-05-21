export default function TipsList({ tips, roofAreaSufficient }) {
  return (
    <div data-testid="tips-list">
      <div style={{ background: 'white', borderRadius: 12, padding: 20, border: '1px solid #eaeaea' }}>
        {tips.map((tip, idx) => (
          <div
            key={idx}
            data-testid="tip-item"
            style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: '12px 0', borderBottom: idx < tips.length - 1 ? '1px solid #f0f0f0' : 'none' }}
          >
            <div style={{
              flexShrink: 0,
              width: 28, height: 28, borderRadius: '50%',
              background: '#e8f4ee', color: '#1f7a4d',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 700,
            }}>✓</div>
            <div style={{ flex: 1, fontSize: 14, lineHeight: 1.55 }}>{tip}</div>
          </div>
        ))}
        {roofAreaSufficient === false && (
          <div
            data-testid="roof-warning"
            style={{
              marginTop: 14,
              padding: 14,
              background: '#fff8e6',
              borderRadius: 10,
              border: '1px solid #f4b324',
              color: '#7a4a00',
              fontSize: 14,
            }}
          >
            <strong>⚠ Roof space note:</strong> Your roof area is smaller than the recommended size. We can still recommend a smaller system that fits — get in touch for a site survey.
          </div>
        )}
      </div>
    </div>
  );
}
