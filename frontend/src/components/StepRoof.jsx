const ROOF_OPTIONS = [
  { value: 'flat_rcc', label: 'Flat RCC', desc: 'Concrete roof, common in apartments' },
  { value: 'sloped', label: 'Sloped', desc: 'Tiled or metal sheet roof' },
];

function RoofCard({ active, onClick, children, testId }) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-active={active ? 'true' : 'false'}
      data-testid={testId}
      style={{
        flex: 1,
        padding: 16,
        borderRadius: 10,
        border: active ? '2px solid #1f7a4d' : '1px solid #d1d5db',
        background: active ? '#e8f4ee' : 'white',
        textAlign: 'left',
        cursor: 'pointer',
      }}
    >
      {children}
    </button>
  );
}

export default function StepRoof({ roofArea, roofType, onRoofAreaChange, onRoofTypeChange }) {
  return (
    <div data-testid="step-roof">
      <h2 style={{ marginTop: 0 }}>Tell us about your roof</h2>
      <label style={{ display: 'block', marginBottom: 24 }}>
        <div style={{ fontWeight: 600, marginBottom: 6 }}>
          Roof area in square feet <span style={{ color: '#6e6e6e', fontWeight: 400 }}>(optional)</span>
        </div>
        <input
          type="number"
          value={roofArea}
          min="0"
          onChange={(e) => onRoofAreaChange(e.target.value)}
          placeholder="e.g. 500"
          style={{
            width: '100%',
            padding: 12,
            borderRadius: 8,
            border: '1px solid #d1d5db',
            fontSize: 15,
          }}
        />
        <p className="helper-text">If you're not sure, leave this blank and we'll estimate it for you.</p>
      </label>

      <h3 style={{ marginBottom: 12 }}>Roof type</h3>
      <div style={{ display: 'flex', gap: 10 }}>
        {ROOF_OPTIONS.map((opt) => (
          <RoofCard
            key={opt.value}
            active={roofType === opt.value}
            onClick={() => onRoofTypeChange(opt.value)}
            testId={`roof-${opt.value}`}
          >
            <div style={{ fontWeight: 700 }}>{opt.label}</div>
            <div style={{ fontSize: 13, color: '#6e6e6e', marginTop: 4 }}>{opt.desc}</div>
          </RoofCard>
        ))}
      </div>
    </div>
  );
}
