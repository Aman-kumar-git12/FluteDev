import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { api } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';
import { AuthShell, ErrorBanner } from '../components/ui';

const MODES = {
  join: 'Join a company',
  company: 'Register a company',
};

// Two ways in:
//  - employees join an EXISTING company with its code and wait for approval;
//  - owners / managers create a NEW company (no code) and are signed in straight away.
export default function SignupPage() {
  const { user, registerCompany } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState('join');
  const [form, setForm] = useState({ name: '', email: '', password: '', companyCode: '', companyName: '', role: 'OWNER' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  if (user) return <Navigate to="/projects" replace />;
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (form.password.length < 8) return setError('Password must be at least 8 characters');
    setBusy(true);
    setError(null);
    try {
      const common = { name: form.name.trim(), email: form.email.trim(), password: form.password };
      if (mode === 'company') {
        await registerCompany({ ...common, companyName: form.companyName.trim(), role: form.role });
        navigate('/team', { replace: true }); // next step: share the company code with employees
      } else {
        const res = await api.signup({ ...common, companyCode: form.companyCode.trim() });
        // Go to the home (sign-in) page with the email filled in. The account is PENDING until a
        // reviewer/manager activates it; the server refuses sign-in until then.
        navigate('/login', {
          replace: true,
          state: {
            email: common.email,
            notice: `Account created for ${res.organization.name}. You can sign in once a reviewer or manager approves it.`,
          },
        });
      }
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
    return undefined;
  };

  return (
    <AuthShell>
      <form className="card auth-card" onSubmit={submit}>
        <h1>Create an account</h1>
        <p className="muted">Employees join with a company code. Owners and managers can register a new company.</p>
        <div className="tabs tabs-stack">
          {Object.entries(MODES).map(([key, label]) => (
            <button key={key} type="button" className={mode === key ? 'active' : ''} onClick={() => { setMode(key); setError(null); }}>
              {label}
            </button>
          ))}
        </div>

        {mode === 'company' ? (
          <>
            <p className="muted small">Creates a new company. You become its admin and can invite employees with the company code.</p>
            <label htmlFor="companyName">Company name</label>
            <input id="companyName" required minLength={2} maxLength={100} value={form.companyName} onChange={set('companyName')} />
            <label htmlFor="role">Your role</label>
            <select id="role" value={form.role} onChange={set('role')}>
              <option value="OWNER">Owner</option>
              <option value="MANAGER">Manager</option>
            </select>
          </>
        ) : (
          <p className="muted small">Ask a reviewer or manager for your company code.</p>
        )}

        <label htmlFor="name">Full name</label>
        <input id="name" required minLength={2} value={form.name} onChange={set('name')} />
        <label htmlFor="email">Work email</label>
        <input id="email" type="email" required value={form.email} onChange={set('email')} />
        <label htmlFor="password">Password (min 8 characters)</label>
        <input id="password" type="password" autoComplete="new-password" required value={form.password} onChange={set('password')} />
        {mode === 'join' && (
          <>
            <label htmlFor="code">Company code</label>
            <input id="code" required value={form.companyCode} onChange={set('companyCode')} />
          </>
        )}
        <ErrorBanner error={error} />
        <button className="btn btn-primary" type="submit" disabled={busy}>
          {busy ? 'Creating…' : mode === 'company' ? 'Create company' : 'Create account'}
        </button>
        <p className="muted small">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </form>
    </AuthShell>
  );
}
