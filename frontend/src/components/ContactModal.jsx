import { useState } from 'react';
import { captureContact } from '../services/api.js';

export default function ContactModal({ assessmentId, isOpen, onClose, onSuccess }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    if (!email.trim() && !phone.trim()) {
      setError('Please share at least an email or phone number');
      return;
    }
    setSubmitting(true);
    try {
      const payload = {};
      if (name.trim()) payload.name = name.trim();
      if (email.trim()) payload.email = email.trim();
      if (phone.trim()) payload.phone = phone.trim();
      await captureContact(assessmentId, payload);
      setSuccess(true);
      setTimeout(() => {
        onSuccess && onSuccess();
        onClose && onClose();
      }, 2000);
    } catch (e) {
      setError(e.response?.data?.message || e.message || 'Something went wrong');
      setSubmitting(false);
    }
  };

  return (
    <div
      data-testid="contact-modal"
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(15,23,42,0.55)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 20, zIndex: 50,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ background: 'white', borderRadius: 16, padding: 28, maxWidth: 440, width: '100%', position: 'relative' }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          style={{ position: 'absolute', top: 14, right: 16, border: 'none', background: 'transparent', fontSize: 22, cursor: 'pointer', color: '#6e6e6e' }}
        >×</button>

        {success ? (
          <div data-testid="success-message" style={{ textAlign: 'center', padding: 20 }}>
            <div style={{ fontSize: 48 }}>✅</div>
            <h2 style={{ marginTop: 12 }}>Thank you!</h2>
            <p style={{ color: '#6e6e6e' }}>We'll send your detailed report shortly.</p>
          </div>
        ) : (
          <form onSubmit={submit}>
            <h2 style={{ marginTop: 0 }}>Get your free detailed report</h2>
            <p style={{ color: '#6e6e6e', marginTop: 0, fontSize: 14 }}>
              We'll send a PDF report and a Lumenor expert can call you back.
            </p>

            <label style={{ display: 'block', marginBottom: 12 }}>
              <div style={{ fontWeight: 600, marginBottom: 4, fontSize: 13 }}>Name</div>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} style={{ width: '100%', padding: 10, border: '1px solid #d1d5db', borderRadius: 8, fontSize: 14 }} />
            </label>

            <label style={{ display: 'block', marginBottom: 12 }}>
              <div style={{ fontWeight: 600, marginBottom: 4, fontSize: 13 }}>Email</div>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ width: '100%', padding: 10, border: '1px solid #d1d5db', borderRadius: 8, fontSize: 14 }} />
            </label>

            <label style={{ display: 'block', marginBottom: 16 }}>
              <div style={{ fontWeight: 600, marginBottom: 4, fontSize: 13 }}>Phone</div>
              <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} style={{ width: '100%', padding: 10, border: '1px solid #d1d5db', borderRadius: 8, fontSize: 14 }} />
            </label>

            {error && <div data-testid="contact-error" className="error-text" style={{ marginBottom: 12 }}>{error}</div>}

            <button type="submit" className="btn btn-primary" disabled={submitting} style={{ width: '100%' }}>
              {submitting ? 'Sending…' : 'Send my report'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
