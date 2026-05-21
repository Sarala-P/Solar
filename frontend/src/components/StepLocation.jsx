const STATES = [
  'Telangana',
  'Andhra Pradesh',
  'Karnataka',
  'Tamil Nadu',
  'Kerala',
  'Maharashtra',
  'Gujarat',
  'Rajasthan',
  'Delhi',
  'Uttar Pradesh',
];

export default function StepLocation({ state, city, onStateChange, onCityChange, error }) {
  return (
    <div data-testid="step-location">
      <h2 style={{ marginTop: 0 }}>Where are you?</h2>
      <label style={{ display: 'block', marginBottom: 16 }}>
        <div style={{ fontWeight: 600, marginBottom: 6 }}>State</div>
        <select
          value={state}
          onChange={(e) => onStateChange(e.target.value)}
          style={{
            width: '100%',
            padding: 12,
            borderRadius: 8,
            border: '1px solid #d1d5db',
            fontSize: 15,
            background: 'white',
          }}
        >
          {STATES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </label>
      <label style={{ display: 'block' }}>
        <div style={{ fontWeight: 600, marginBottom: 6 }}>City</div>
        <input
          type="text"
          value={city}
          onChange={(e) => onCityChange(e.target.value)}
          placeholder="e.g. Hyderabad"
          style={{
            width: '100%',
            padding: 12,
            borderRadius: 8,
            border: '1px solid #d1d5db',
            fontSize: 15,
          }}
        />
      </label>
      {error && <div className="error-text">{error}</div>}
      <p className="helper-text">
        Your location determines tariff rates, peak sun hours, and installation cost in our calculations.
      </p>
    </div>
  );
}
