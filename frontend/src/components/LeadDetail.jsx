import { useState } from 'react';
import { formatRupees, formatKw } from '../utils/formatters.js';

const STATUSES = ['new', 'contacted', 'site_visit', 'converted', 'lost'];

export default function LeadDetail({ lead, onStatusUpdate, onClose }) {
  const [status, setStatus] = useState(lead.status || 'new');
  const [notes, setNotes] = useState(lead.notes || '');
  const [saving, setSaving] = useState(false);

  const handleUpdate = async () => {
    setSaving(true);
    try {
      await onStatusUpdate(lead.id, { status, notes });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      data-testid="lead-detail"
      style={{
        background: 'white',
        borderRadius: 12,
        padding: 24,
        border: '1px solid #eaeaea',
        marginTop: 16,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
        <div>
          <h2 style={{ margin: 0 }}>{lead.name || 'Anonymous lead'}</h2>
          <div style={{ color: '#6e6e6e', fontSize: 14, marginTop: 2 }}>
            {lead.email && <span>{lead.email}</span>}
            {lead.email && lead.phone && <span> • </span>}
            {lead.phone && <span>{lead.phone}</span>}
            {!lead.email && !lead.phone && <span>No contact info captured</span>}
          </div>
        </div>
        <button type="button" onClick={onClose} className="btn btn-secondary">Close</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14, marginBottom: 20 }}>
        <DetailCell label="Location" value={`${lead.city}, ${lead.state}`} />
        <DetailCell label="Monthly bill" value={formatRupees(lead.monthlyBill)} />
        <DetailCell label="System size" value={formatKw(lead.systemSizeKw)} />
        <DetailCell label="Install cost" value={formatRupees(lead.installCost)} />
        <DetailCell label="Subsidy" value={formatRupees(lead.subsidyAmount)} />
        <DetailCell label="Net cost" value={formatRupees(lead.netCost)} />
        <DetailCell label="Monthly savings" value={formatRupees(lead.monthlySavings)} />
        <DetailCell label="Payback" value={`${lead.paybackYears} years`} />
      </div>

      {lead.aiSummary && (
        <div style={{ background: '#f9fafb', padding: 14, borderRadius: 10, marginBottom: 16, fontSize: 14, lineHeight: 1.5 }}>
          {lead.aiSummary}
        </div>
      )}

      {Array.isArray(lead.aiTips) && lead.aiTips.length > 0 && (
        <ul style={{ marginTop: 0, paddingLeft: 20, color: '#374151', fontSize: 14, lineHeight: 1.6 }}>
          {lead.aiTips.map((tip, i) => <li key={i}>{tip}</li>)}
        </ul>
      )}

      <div style={{ marginTop: 20, paddingTop: 20, borderTop: '1px solid #eaeaea' }}>
        <label style={{ display: 'block', marginBottom: 12 }}>
          <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 4 }}>Status</div>
          <select
            data-testid="status-select"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            style={{ padding: 10, border: '1px solid #d1d5db', borderRadius: 8, fontSize: 14 }}
          >
            {STATUSES.map((s) => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
          </select>
        </label>

        <label style={{ display: 'block', marginBottom: 14 }}>
          <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 4 }}>Notes</div>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            style={{ width: '100%', padding: 10, border: '1px solid #d1d5db', borderRadius: 8, fontSize: 14, fontFamily: 'inherit' }}
          />
        </label>

        <button type="button" className="btn btn-primary" disabled={saving} onClick={handleUpdate}>
          {saving ? 'Updating…' : 'Update Status'}
        </button>
      </div>
    </div>
  );
}

function DetailCell({ label, value }) {
  return (
    <div>
      <div style={{ fontSize: 11, color: '#6e6e6e', textTransform: 'uppercase', letterSpacing: 0.5 }}>{label}</div>
      <div style={{ fontWeight: 700, marginTop: 2 }}>{value}</div>
    </div>
  );
}
