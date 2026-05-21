import ScoreBadge, { tierFor } from './ScoreBadge.jsx';
import { formatRupees, formatKw, formatDate } from '../utils/formatters.js';

const STATUS_COLORS = {
  new: '#1f7a4d',
  contacted: '#2563eb',
  site_visit: '#a855f7',
  converted: '#059669',
  lost: '#6b7280',
};

export default function LeadTable({ leads, selectedId, onSelectLead }) {
  if (!leads || leads.length === 0) {
    return (
      <div
        data-testid="leads-empty"
        style={{
          padding: 48,
          textAlign: 'center',
          background: 'white',
          borderRadius: 12,
          border: '1px solid #eaeaea',
          color: '#6e6e6e',
        }}
      >
        <div style={{ fontSize: 36 }}>🌞</div>
        <h3 style={{ marginTop: 10, marginBottom: 4 }}>No leads yet</h3>
        <div style={{ fontSize: 14 }}>New customer assessments will appear here.</div>
      </div>
    );
  }

  return (
    <div style={{ overflowX: 'auto', background: 'white', borderRadius: 12, border: '1px solid #eaeaea' }}>
      <table data-testid="lead-table" style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
        <thead>
          <tr style={{ background: '#f9fafb', textAlign: 'left', color: '#374151' }}>
            <th style={{ padding: 12 }}>Name</th>
            <th style={{ padding: 12 }}>Location</th>
            <th style={{ padding: 12 }}>Bill</th>
            <th style={{ padding: 12 }}>Score</th>
            <th style={{ padding: 12 }}>System</th>
            <th style={{ padding: 12 }}>Savings</th>
            <th style={{ padding: 12 }}>Status</th>
            <th style={{ padding: 12 }}>Date</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => {
            const isSelected = selectedId === lead.id;
            return (
              <tr
                key={lead.id}
                data-testid="lead-row"
                onClick={() => onSelectLead(lead)}
                style={{
                  cursor: 'pointer',
                  background: isSelected ? '#e8f4ee' : 'white',
                  borderTop: '1px solid #f0f0f0',
                }}
              >
                <td style={{ padding: 12, fontWeight: 600 }}>{lead.name || 'Anonymous'}</td>
                <td style={{ padding: 12 }}>{lead.city}, {lead.state}</td>
                <td style={{ padding: 12 }}>{formatRupees(lead.monthlyBill)}</td>
                <td style={{ padding: 12 }}>
                  <ScoreBadge score={lead.leadScore || 0} tier={tierFor(lead.leadScore || 0)} />
                </td>
                <td style={{ padding: 12 }}>{formatKw(lead.systemSizeKw)}</td>
                <td style={{ padding: 12 }}>{formatRupees(lead.monthlySavings)}</td>
                <td style={{ padding: 12, color: STATUS_COLORS[lead.status] || '#374151', fontWeight: 600, textTransform: 'capitalize' }}>
                  {lead.status?.replace('_', ' ')}
                </td>
                <td style={{ padding: 12, color: '#6e6e6e' }}>{formatDate(lead.createdAt)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
