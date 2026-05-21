const PROPERTY_OPTIONS = [
  { value: 'residential', label: 'Residential', icon: '🏠', desc: 'Home or apartment' },
  { value: 'commercial', label: 'Commercial', icon: '🏢', desc: 'Office or shop' },
  { value: 'industrial', label: 'Industrial', icon: '🏭', desc: 'Factory or plant' },
];

const OWNERSHIP_OPTIONS = [
  { value: 'own', label: 'I own this property' },
  { value: 'rented', label: 'I rent this property' },
];

function Card({ active, onClick, children, testId }) {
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
        transition: 'all 150ms ease',
      }}
    >
      {children}
    </button>
  );
}

export default function StepProperty({ propertyType, ownership, onPropertyTypeChange, onOwnershipChange }) {
  return (
    <div data-testid="step-property">
      <h2 style={{ marginTop: 0 }}>What kind of property is this?</h2>
      <div style={{ display: 'flex', gap: 10, marginBottom: 28, flexWrap: 'wrap' }}>
        {PROPERTY_OPTIONS.map((opt) => (
          <Card
            key={opt.value}
            active={propertyType === opt.value}
            onClick={() => onPropertyTypeChange(opt.value)}
            testId={`property-${opt.value}`}
          >
            <div style={{ fontSize: 28 }}>{opt.icon}</div>
            <div style={{ fontWeight: 700, marginTop: 6 }}>{opt.label}</div>
            <div style={{ fontSize: 13, color: '#6e6e6e', marginTop: 2 }}>{opt.desc}</div>
          </Card>
        ))}
      </div>

      <h3 style={{ marginBottom: 12 }}>Do you own this place?</h3>
      <div style={{ display: 'flex', gap: 10 }}>
        {OWNERSHIP_OPTIONS.map((opt) => (
          <Card
            key={opt.value}
            active={ownership === opt.value}
            onClick={() => onOwnershipChange(opt.value)}
            testId={`ownership-${opt.value}`}
          >
            <div style={{ fontWeight: 600 }}>{opt.label}</div>
          </Card>
        ))}
      </div>
    </div>
  );
}
