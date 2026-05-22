import { useState, useEffect, useRef } from 'react';
import FloatingInput from './ui/FloatingInput.jsx';
import { searchLocations, reverseGeocode, getCurrentPosition } from '../services/locationService.js';

const STATES = [
  'Telangana', 'Andhra Pradesh', 'Karnataka', 'Tamil Nadu', 'Kerala',
  'Maharashtra', 'Gujarat', 'Rajasthan', 'Delhi', 'Uttar Pradesh',
];

const AREA_TYPES = [
  { value: 'rural', label: 'Rural', icon: '🌾', cap: 'Up to 5 kW' },
  { value: 'semi_urban', label: 'Semi-Urban', icon: '🏘️', cap: 'Up to 8 kW' },
  { value: 'urban', label: 'Urban', icon: '🏙️', cap: 'Up to 12 kW' },
  { value: 'metro', label: 'Metro', icon: '🌆', cap: 'Up to 20 kW' },
];

export default function StepLocation({
  state,
  city,
  areaType,
  locationLabel,
  onStateChange,
  onCityChange,
  onAreaTypeChange,
  onLocationLabelChange,
  error,
}) {
  const [query, setQuery] = useState(locationLabel || '');
  const [suggestions, setSuggestions] = useState([]);
  const [searching, setSearching] = useState(false);
  const [locating, setLocating] = useState(false);
  const [locError, setLocError] = useState(null);
  const debounceRef = useRef(null);

  useEffect(() => {
    if (!query || query.length < 2 || (locationLabel && query === locationLabel)) {
      setSuggestions([]);
      return;
    }
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      setSearching(true);
      try {
        const results = await searchLocations(query);
        setSuggestions(results);
      } catch {
        setSuggestions([]);
      } finally {
        setSearching(false);
      }
    }, 350);
    return () => clearTimeout(debounceRef.current);
  }, [query, locationLabel]);

  const applyLocation = (loc) => {
    onCityChange(loc.city || '');
    if (loc.state) onStateChange(loc.state);
    if (loc.suggestedAreaType) onAreaTypeChange(loc.suggestedAreaType);
    const label = loc.displayName || `${loc.city}, ${loc.state}`;
    onLocationLabelChange(label);
    setQuery(label);
    setSuggestions([]);
  };

  const handleUseMyLocation = async () => {
    setLocating(true);
    setLocError(null);
    try {
      const { lat, lon } = await getCurrentPosition();
      const loc = await reverseGeocode(lat, lon);
      applyLocation(loc);
    } catch (e) {
      setLocError(e.message || 'Could not detect location');
    } finally {
      setLocating(false);
    }
  };

  return (
    <div data-testid="step-location">
      <h2 className="step-title">Where is your property?</h2>
      <p className="step-subtitle">
        Use GPS or search — we pull city & state from OpenStreetMap and tailor panel sizes to your area type.
      </p>

      <button
        type="button"
        className="btn btn-location"
        onClick={handleUseMyLocation}
        disabled={locating}
        data-testid="use-my-location"
      >
        {locating ? '⏳ Detecting location…' : '📍 Use my current location'}
      </button>
      {locError && <div className="error-text">{locError}</div>}

      <div className="divider-row">or search</div>

      <div className="location-search-wrap">
        <FloatingInput
          id="location-search"
          label="Search city or locality"
          icon="🔍"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            onLocationLabelChange(e.target.value);
          }}
          autoComplete="off"
          data-testid="location-search"
        />
        {searching && <p className="helper-text">Searching…</p>}
        {suggestions.length > 0 && (
          <ul className="location-dropdown" data-testid="location-suggestions">
            {suggestions.map((loc, i) => (
              <li key={`${loc.latitude}-${loc.longitude}-${i}`}>
                <button type="button" onClick={() => applyLocation(loc)}>
                  {loc.displayName}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {city && (
        <div className="location-selected" data-testid="location-selected">
          <div className="location-selected__city">{city}</div>
          <div className="location-selected__meta">{state} · detected via location API</div>
        </div>
      )}

      <label className="field-label" style={{ marginTop: 8 }}>
        State <span style={{ fontWeight: 400, color: 'var(--color-text-muted)' }}>(adjust if needed)</span>
      </label>
      <select
        className="select-field"
        value={state}
        onChange={(e) => onStateChange(e.target.value)}
        data-testid="state-select"
      >
        {STATES.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>

      <div style={{ marginTop: 24 }}>
        <label className="field-label">Area type</label>
        <p className="helper-text" style={{ marginTop: 0 }}>
          We recommend panel capacity based on locality — semi-urban areas typically use systems under 8 kW.
        </p>
        <div className="area-type-grid">
          {AREA_TYPES.map((opt) => (
            <button
              key={opt.value}
              type="button"
              className="area-type-card"
              data-active={areaType === opt.value ? 'true' : 'false'}
              data-testid={`area-${opt.value}`}
              onClick={() => onAreaTypeChange(opt.value)}
            >
              <span className="area-type-card__icon">{opt.icon}</span>
              <span className="area-type-card__label">{opt.label}</span>
              <span className="area-type-card__cap">{opt.cap}</span>
            </button>
          ))}
        </div>
      </div>

      {error && <div className="error-text">{error}</div>}
    </div>
  );
}
