import { useEffect, useMemo, useState } from 'react';
import LeadTable from '../components/LeadTable.jsx';
import LeadDetail from '../components/LeadDetail.jsx';
import { getLeads, updateLeadStatus } from '../services/api.js';

const STATUSES = ['all', 'new', 'contacted', 'site_visit', 'converted', 'lost'];

function readAuth() {
  try {
    const raw = sessionStorage.getItem('solariq_auth');
    if (!raw) return null;
    return JSON.parse(raw);
  } catch { return null; }
}

function LoginForm({ onAuth }) {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await getLeads({ auth: { username, password } });
      sessionStorage.setItem('solariq_auth', JSON.stringify({ username, password }));
      onAuth({ username, password });
    } catch (err) {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="container" style={{ maxWidth: 380 }}>
      <div className="brand">Lumenor SolarIQ <small>Dashboard</small></div>
      <form onSubmit={submit} className="card" style={{ marginTop: 16 }}>
        <h2 style={{ marginTop: 0 }}>Sales team login</h2>
        <label style={{ display: 'block', marginBottom: 12 }}>
          <div style={{ fontWeight: 600, marginBottom: 4 }}>Username</div>
          <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} style={{ width: '100%', padding: 10, border: '1px solid #d1d5db', borderRadius: 8 }} />
        </label>
        <label style={{ display: 'block', marginBottom: 14 }}>
          <div style={{ fontWeight: 600, marginBottom: 4 }}>Password</div>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ width: '100%', padding: 10, border: '1px solid #d1d5db', borderRadius: 8 }} />
        </label>
        {error && <div className="error-text" style={{ marginBottom: 10 }}>{error}</div>}
        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Sign in</button>
      </form>
    </div>
  );
}

export default function DashboardPage() {
  const [auth, setAuth] = useState(readAuth());
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [minScore, setMinScore] = useState(0);
  const [error, setError] = useState(null);

  const refresh = async (a = auth) => {
    if (!a) return;
    setLoading(true);
    setError(null);
    try {
      const data = await getLeads({ auth: a });
      setLeads(data);
    } catch (e) {
      if (e.response?.status === 401 || e.response?.status === 403) {
        sessionStorage.removeItem('solariq_auth');
        setAuth(null);
      } else {
        setError(e.message || 'Failed to load leads');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (auth) refresh(auth);
  }, [auth]);

  const filtered = useMemo(() => {
    return leads.filter((l) => {
      if (statusFilter !== 'all' && l.status !== statusFilter) return false;
      if ((l.leadScore || 0) < minScore) return false;
      return true;
    });
  }, [leads, statusFilter, minScore]);

  const stats = useMemo(() => {
    const total = leads.length;
    const hot = leads.filter((l) => (l.leadScore || 0) >= 75).length;
    const warm = leads.filter((l) => (l.leadScore || 0) >= 50 && (l.leadScore || 0) < 75).length;
    const avg = total === 0 ? 0 : Math.round(leads.reduce((s, l) => s + (l.leadScore || 0), 0) / total);
    return { total, hot, warm, avg };
  }, [leads]);

  if (!auth) return <LoginForm onAuth={setAuth} />;

  const handleStatusUpdate = async (leadId, payload) => {
    try {
      await updateLeadStatus(leadId, payload, auth);
      setSelected(null);
      await refresh();
    } catch (e) {
      alert('Failed to update status: ' + (e.response?.data?.message || e.message));
    }
  };

  return (
    <div className="container" style={{ maxWidth: 1180 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <div className="brand">Lumenor SolarIQ <small>Lead Dashboard</small></div>
        </div>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => { sessionStorage.removeItem('solariq_auth'); setAuth(null); }}
        >
          Sign out
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 14, marginTop: 16, marginBottom: 16 }}>
        <StatCard label="Total leads" value={stats.total} color="#1f7a4d" />
        <StatCard label="Hot (≥75)" value={stats.hot} color="#b91c1c" />
        <StatCard label="Warm (50–74)" value={stats.warm} color="#b45309" />
        <StatCard label="Average score" value={stats.avg} color="#374151" />
      </div>

      <div className="card" style={{ display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap', padding: 14 }}>
        <label style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 14 }}>
          <span style={{ color: '#6e6e6e' }}>Status</span>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={{ padding: 8, border: '1px solid #d1d5db', borderRadius: 8 }}>
            {STATUSES.map((s) => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
          </select>
        </label>
        <label style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 14, flex: 1, minWidth: 220 }}>
          <span style={{ color: '#6e6e6e' }}>Min score</span>
          <input type="range" min="0" max="100" value={minScore} onChange={(e) => setMinScore(Number(e.target.value))} style={{ flex: 1 }} />
          <span style={{ fontWeight: 700 }}>{minScore}</span>
        </label>
        <button type="button" className="btn btn-secondary" onClick={() => refresh()}>Refresh</button>
      </div>

      {error && <div className="error-text">{error}</div>}
      {loading && <div style={{ color: '#6e6e6e', marginBottom: 8 }}>Loading leads…</div>}

      <LeadTable leads={filtered} selectedId={selected?.id} onSelectLead={setSelected} />

      {selected && (
        <LeadDetail
          lead={selected}
          onStatusUpdate={handleStatusUpdate}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}

function StatCard({ label, value, color }) {
  return (
    <div style={{ background: 'white', borderRadius: 12, padding: 18, border: '1px solid #eaeaea' }}>
      <div style={{ fontSize: 12, color: '#6e6e6e', textTransform: 'uppercase', letterSpacing: 0.5 }}>{label}</div>
      <div style={{ fontSize: 30, fontWeight: 800, marginTop: 4, color }}>{value}</div>
    </div>
  );
}
