import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import HeroBanner from '../components/HeroBanner.jsx';
import MetricGrid from '../components/MetricGrid.jsx';
import ProjectionChart from '../components/ProjectionChart.jsx';
import TipsList from '../components/TipsList.jsx';
import ContactModal from '../components/ContactModal.jsx';

export default function ResultsPage() {
  const navigate = useNavigate();
  const [result, setResult] = useState(null);
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem('solariq_result');
      if (!raw) {
        navigate('/', { replace: true });
        return;
      }
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.assessmentId) {
        navigate('/', { replace: true });
        return;
      }
      setResult(parsed);
      const meta = sessionStorage.getItem('solariq_input');
      if (meta) {
        try {
          const m = JSON.parse(meta);
          setCity(m.city || '');
          setState(m.state || '');
        } catch {}
      }
    } catch {
      navigate('/', { replace: true });
    }
  }, [navigate]);

  if (!result) return null;

  const onSuccess = () => setNotice('Report sent. Check your inbox.');

  return (
    <div className="container" style={{ maxWidth: 900 }}>
      <Link to="/" style={{ color: '#1f7a4d', fontSize: 14, textDecoration: 'none', display: 'inline-block', marginBottom: 16 }}>
        ← Recalculate
      </Link>

      {notice && (
        <div
          data-testid="notice"
          style={{
            background: '#e8f4ee',
            border: '1px solid #1f7a4d',
            color: '#14532d',
            padding: 12,
            borderRadius: 10,
            marginBottom: 16,
            fontSize: 14,
            fontWeight: 600,
          }}
        >
          {notice}
        </div>
      )}

      <HeroBanner
        monthlySavings={result.monthlySavings}
        systemSizeKw={result.systemSizeKw}
        paybackYears={result.paybackYears}
        city={city || 'your city'}
        state={state}
      />

      <div
        data-testid="ai-summary"
        style={{
          background: '#fff8e6',
          border: '1px solid #f4d68a',
          borderRadius: 12,
          padding: 18,
          marginBottom: 24,
          fontSize: 15,
          lineHeight: 1.6,
        }}
      >
        {result.aiSummary}
      </div>

      <MetricGrid result={result} />

      <h2 style={{ marginTop: 32 }}>25 Year Financial Projection</h2>
      <ProjectionChart projection={result.projection25yr} netCost={result.netCost} />

      <h2 style={{ marginTop: 36 }}>Personalized Insights</h2>
      <TipsList tips={result.aiTips} roofAreaSufficient={result.roofAreaSufficient} />

      <div
        style={{
          marginTop: 32,
          background: 'linear-gradient(135deg, #14532d, #1f7a4d)',
          color: 'white',
          borderRadius: 16,
          padding: 28,
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: 22, fontWeight: 700 }}>Get your free detailed report</div>
        <div style={{ opacity: 0.85, marginTop: 6, fontSize: 14 }}>
          Includes financing options, EMI plans starting Rs 2,500/month, and installation timeline.
        </div>
        <button
          type="button"
          className="btn"
          onClick={() => setModalOpen(true)}
          style={{ marginTop: 18, background: '#f4b324', color: '#14532d', fontWeight: 700 }}
        >
          Send report to my email →
        </button>
      </div>

      <ContactModal
        assessmentId={result.assessmentId}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={onSuccess}
      />
    </div>
  );
}
