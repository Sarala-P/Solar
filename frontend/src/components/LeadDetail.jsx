import { useState } from 'react';
import FloatingInput from './ui/FloatingInput.jsx';
import Button from './ui/Button.jsx';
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
    <div className="card glass-card--hover" data-testid="lead-detail" style={{ marginTop: 20, animation: 'fadeSlideUp 0.4s var(--ease-out) both' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
        <div>
          <h2 className="step-title" style={{ marginTop: 0 }}>{lead.name || 'Anonymous lead'}</h2>
          <p className="helper-text" style={{ marginTop: 4 }}>
            {lead.email && <span>{lead.email}</span>}
            {lead.email && lead.phone && ' · '}
            {lead.phone && <span>{lead.phone}</span>}
            {!lead.email && !lead.phone && 'No contact captured yet'}
          </p>
        </div>
        <Button variant="secondary" size="sm" onClick={onClose}>Close</Button>
      </div>

      <div className="metric-grid" style={{ marginBottom: 20 }}>
        {[
          ['Location', `${lead.city}, ${lead.state}`],
          ['Monthly bill', formatRupees(lead.monthlyBill)],
          ['System', formatKw(lead.systemSizeKw)],
          ['Install', formatRupees(lead.installCost)],
          ['Subsidy', formatRupees(lead.subsidyAmount)],
          ['Net cost', formatRupees(lead.netCost)],
          ['Savings/mo', formatRupees(lead.monthlySavings)],
          ['Payback', `${lead.paybackYears} yrs`],
        ].map(([label, value]) => (
          <div key={label} className="metric-card">
            <div className="metric-card__label">{label}</div>
            <div className="metric-card__value" style={{ fontSize: '1.1rem' }}>{value}</div>
          </div>
        ))}
      </div>

      {lead.aiSummary && (
        <div className="ai-summary-box" style={{ marginBottom: 16, fontSize: 14 }}>
          {lead.aiSummary}
        </div>
      )}

      {Array.isArray(lead.aiTips) && lead.aiTips.length > 0 && (
        <ul style={{ margin: '0 0 20px', paddingLeft: 20, lineHeight: 1.6, color: '#475569' }}>
          {lead.aiTips.map((tip, i) => <li key={i}>{tip}</li>)}
        </ul>
      )}

      <div style={{ borderTop: '2px solid #f1f5f9', paddingTop: 24 }}>
        <label className="field-label">Status</label>
        <select
          data-testid="status-select"
          className="select-field"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          style={{ marginBottom: 16 }}
        >
          {STATUSES.map((s) => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
        </select>

        <FloatingInput
          id="lead-notes"
          as="textarea"
          label="Notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
          style={{ minHeight: 88, resize: 'vertical' }}
        />

        <Button variant="primary" glow loading={saving} onClick={handleUpdate}>
          Update status
        </Button>
      </div>
    </div>
  );
}
