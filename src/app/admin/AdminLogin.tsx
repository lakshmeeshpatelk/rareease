'use client';

import { useState } from 'react';
import { useAdminStore } from '@/store/adminStore';

export default function AdminLogin() {
  const { login } = useAdminStore();
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);
  const [show, setShow]         = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    await new Promise(r => setTimeout(r, 500));
    const ok = login(password);
    setLoading(false);
    if (!ok) { setError('Incorrect password. Try again.'); setPassword(''); }
  };

  return (
    <div style={{
      minHeight: '100dvh', background: '#060606',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 24, fontFamily: 'var(--font-body, system-ui)',
    }}>
      <div style={{ width: '100%', maxWidth: 380 }}>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <div style={{ fontFamily: 'var(--font-display, system-ui)', fontSize: 36, letterSpacing: '0.15em', color: '#fff', marginBottom: 6 }}>
            RARE EASE
          </div>
          <div style={{ fontSize: 9, letterSpacing: '0.35em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.25)' }}>
            Admin Panel
          </div>
        </div>

        {/* Card */}
        <div style={{ background: '#0d0d0d', border: '1px solid rgba(255,255,255,0.08)', padding: '36px 32px' }}>
          <h1 style={{ fontSize: 16, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#fff', marginBottom: 8 }}>
            Sign In
          </h1>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', marginBottom: 28 }}>
            Enter your admin password to access the dashboard.
          </p>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: 9, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: 8 }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={show ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  autoFocus
                  style={{
                    width: '100%', background: 'rgba(255,255,255,0.04)',
                    border: `1px solid ${error ? 'rgba(255,80,80,0.4)' : 'rgba(255,255,255,0.1)'}`,
                    color: '#fff', fontSize: 13, padding: '13px 44px 13px 14px',
                    outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box',
                    transition: 'border-color 0.2s',
                  }}
                  onFocus={e => { if (!error) e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; }}
                  onBlur={e  => { if (!error) e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
                />
                <button
                  type="button"
                  onClick={() => setShow(s => !s)}
                  style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'rgba(255,255,255,0.3)', cursor: 'pointer', padding: 2 }}
                >
                  {show
                    ? <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                    : <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  }
                </button>
              </div>
              {error && <p style={{ fontSize: 11, color: '#ff6b6b', marginTop: 7 }}>{error}</p>}
            </div>

            <button
              type="submit"
              disabled={loading || !password}
              style={{
                width: '100%', height: 46, background: '#c3ce94', color: '#000',
                border: 'none', fontFamily: 'inherit', fontSize: 11, fontWeight: 700,
                letterSpacing: '0.22em', textTransform: 'uppercase',
                cursor: loading || !password ? 'not-allowed' : 'pointer',
                opacity: loading || !password ? 0.65 : 1,
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                transition: 'opacity 0.2s, background 0.2s',
                marginTop: 8,
              }}
              onMouseEnter={e => { if (!loading && password) e.currentTarget.style.background = '#d4dca8'; }}
              onMouseLeave={e => { e.currentTarget.style.background = '#c3ce94'; }}
            >
              {loading
                ? <><span style={{ width: 12, height: 12, border: '2px solid rgba(0,0,0,0.25)', borderTopColor: '#000', borderRadius: '50%', animation: 'spin 0.7s linear infinite', display: 'inline-block' }} /> Signing in…</>
                : 'Sign In →'
              }
            </button>
          </form>
        </div>

        <p style={{ textAlign: 'center', fontSize: 10, color: 'rgba(255,255,255,0.15)', marginTop: 24, letterSpacing: '0.1em' }}>
          Default password: <span style={{ color: 'rgba(255,255,255,0.3)', fontFamily: 'monospace' }}>rareease2025</span>
        </p>
      </div>

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
