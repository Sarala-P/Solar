import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar.jsx';
import StepLocation from '../components/StepLocation.jsx';
import StepBill from '../components/StepBill.jsx';
import StepProperty from '../components/StepProperty.jsx';
import StepRoof from '../components/StepRoof.jsx';
import LoadingScreen from '../components/LoadingScreen.jsx';
import { createAssessment } from '../services/api.js';

const TOTAL_STEPS = 4;

const DEFAULT_DATA = {
  state: 'Telangana',
  city: 'Hyderabad',
  propertyType: 'residential',
  monthlyBill: 3000,
  roofType: 'flat_rcc',
  ownership: 'own',
  roofAreaSqft: '',
};

export default function CalculatorPage() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState(DEFAULT_DATA);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [stepError, setStepError] = useState(null);
  const navigate = useNavigate();

  const update = (key, value) => setData((prev) => ({ ...prev, [key]: value }));

  const validateStep = () => {
    if (step === 1) {
      if (!data.city || !data.city.trim()) {
        setStepError('Please enter your city');
        return false;
      }
    }
    if (step === 2) {
      if (!data.monthlyBill || Number(data.monthlyBill) < 500) {
        setStepError('Bill must be at least Rs 500');
        return false;
      }
    }
    setStepError(null);
    return true;
  };

  const next = async () => {
    if (!validateStep()) return;
    if (step < TOTAL_STEPS) {
      setStep(step + 1);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const payload = {
        city: data.city.trim(),
        state: data.state,
        propertyType: data.propertyType,
        monthlyBill: Number(data.monthlyBill),
        roofType: data.roofType,
        ownership: data.ownership,
      };
      if (data.roofAreaSqft && Number(data.roofAreaSqft) > 0) {
        payload.roofAreaSqft = Number(data.roofAreaSqft);
      }
      const result = await createAssessment(payload);
      sessionStorage.setItem('solariq_result', JSON.stringify(result));
      sessionStorage.setItem('solariq_input', JSON.stringify(payload));
      navigate('/results');
    } catch (e) {
      setError(e.response?.data?.message || e.message || 'Something went wrong');
      setLoading(false);
    }
  };

  const back = () => {
    setStepError(null);
    if (step > 1) setStep(step - 1);
  };

  if (loading) {
    return <LoadingScreen city={data.city} state={data.state} />;
  }

  return (
    <div className="container">
      <div className="brand">Lumenor SolarIQ <small>by Lumenor</small></div>
      <ProgressBar currentStep={step} totalSteps={TOTAL_STEPS} />

      <div className="card">
        {step === 1 && (
          <StepLocation
            state={data.state}
            city={data.city}
            onStateChange={(v) => update('state', v)}
            onCityChange={(v) => update('city', v)}
            error={stepError}
          />
        )}
        {step === 2 && (
          <StepBill
            value={Number(data.monthlyBill)}
            onChange={(v) => update('monthlyBill', v)}
            error={stepError}
          />
        )}
        {step === 3 && (
          <StepProperty
            propertyType={data.propertyType}
            ownership={data.ownership}
            onPropertyTypeChange={(v) => update('propertyType', v)}
            onOwnershipChange={(v) => update('ownership', v)}
          />
        )}
        {step === 4 && (
          <StepRoof
            roofArea={data.roofAreaSqft}
            roofType={data.roofType}
            onRoofAreaChange={(v) => update('roofAreaSqft', v)}
            onRoofTypeChange={(v) => update('roofType', v)}
          />
        )}
      </div>

      {error && <div className="error-text" style={{ marginBottom: 12 }}>{error}</div>}

      <div className="nav-row">
        {step > 1 ? (
          <button type="button" className="btn btn-secondary" onClick={back}>Back</button>
        ) : <span />}
        <button type="button" className="btn btn-primary" onClick={next}>
          {step < TOTAL_STEPS ? 'Continue →' : 'Calculate My Savings →'}
        </button>
      </div>
    </div>
  );
}
