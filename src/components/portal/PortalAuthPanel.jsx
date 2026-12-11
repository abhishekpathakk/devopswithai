import { useState } from 'react';
import { AlertCircle, ArrowRight, KeyRound, UserPlus } from 'lucide-react';
import { PORTAL_TRACKS } from '../../data/studentPortalData';
import { loginStudent, signUpStudent } from '../../utils/portalStorage';

export default function PortalAuthPanel({ onAuthSuccess }) {
  const [mode, setMode] = useState('signup');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [track, setTrack] = useState(PORTAL_TRACKS[0]);
  const [targetRole, setTargetRole] = useState('');
  const [error, setError] = useState('');

  const handleModeSwitch = (nextMode) => {
    setMode(nextMode);
    setError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');

    if (mode === 'signup') {
      const result = signUpStudent({
        name,
        email,
        password,
        track,
        targetRole,
      });

      if (!result.ok) {
        setError(result.error || 'Unable to create student account.');
        return;
      }

      onAuthSuccess(result);
      return;
    }

    const result = loginStudent(email, password);
    if (!result.ok) {
      setError(result.error || 'Invalid email or password.');
      return;
    }

    onAuthSuccess(result);
  };

  return (
    <section className="portal-auth-card" aria-labelledby="portal-auth-heading">
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          flexWrap: 'wrap',
          marginBottom: '1rem',
        }}
      >
        <h2 id="portal-auth-heading" style={{ fontSize: '1.35rem' }}>
          Student Access Console
        </h2>
        <span className="portal-mono-tag">LOCAL SANDBOX AUTH</span>
      </div>

      <div className="portal-auth-tabs" role="tablist" aria-label="Authentication mode">
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'signup'}
          data-testid="auth-tab-signup"
          className={`portal-auth-tab ${mode === 'signup' ? 'is-active' : ''}`}
          onClick={() => handleModeSwitch('signup')}
        >
          <UserPlus size={14} style={{ marginRight: '0.35rem', verticalAlign: '-2px' }} />
          New Student Sign Up
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'login'}
          data-testid="auth-tab-login"
          className={`portal-auth-tab ${mode === 'login' ? 'is-active' : ''}`}
          onClick={() => handleModeSwitch('login')}
        >
          <KeyRound size={14} style={{ marginRight: '0.35rem', verticalAlign: '-2px' }} />
          Returning Login
        </button>
      </div>

      <form className="portal-auth-form" onSubmit={handleSubmit}>
        {mode === 'signup' && (
          <div>
            <label htmlFor="auth-name-input" className="portal-label">
              Full Name
            </label>
            <input
              id="auth-name-input"
              data-testid="auth-name-input"
              type="text"
              name="name"
              className="portal-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Ananya Sharma"
              autoComplete="name"
              required
            />
          </div>
        )}

        <div>
          <label htmlFor="auth-email-input" className="portal-label">
            Email Address
          </label>
          <input
            id="auth-email-input"
            data-testid="auth-email-input"
            type="email"
            name="username"
            className="portal-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@domain.com"
            autoComplete="username"
            required
          />
        </div>

        <div>
          <label htmlFor="auth-password-input" className="portal-label">
            Password
          </label>
          <input
            id="auth-password-input"
            data-testid="auth-password-input"
            type="password"
            name="password"
            className="portal-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={mode === 'signup' ? 'Minimum 4 characters' : 'Enter your password'}
            autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
            required
          />
        </div>

        {mode === 'signup' && (
          <>
            <div>
              <label htmlFor="auth-track-select" className="portal-label">
                Primary Engineering Track
              </label>
              <select
                id="auth-track-select"
                data-testid="auth-track-select"
                className="portal-select"
                value={track}
                onChange={(e) => setTrack(e.target.value)}
              >
                {PORTAL_TRACKS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="auth-role-input" className="portal-label">
                Target Role (Optional)
              </label>
              <input
                id="auth-role-input"
                type="text"
                className="portal-input"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                placeholder="e.g., Senior SRE / Platform Engineer"
              />
            </div>
          </>
        )}

        {error && (
          <div className="portal-error-banner" role="alert" data-testid="auth-error">
            <AlertCircle size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
            <span>{error}</span>
          </div>
        )}

        <button type="submit" className="portal-btn portal-btn--primary" data-testid="auth-submit-btn">
          <span>{mode === 'signup' ? 'Create Account & Enter Portal' : 'Sign In & Restore Progress'}</span>
          <ArrowRight size={16} />
        </button>
      </form>

    </section>
  );
}
