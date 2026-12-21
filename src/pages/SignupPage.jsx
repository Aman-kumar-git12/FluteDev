import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/endpoints';
import { ErrorBanner, SuccessBanner } from '../components/ui';

export default function SignupPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', companyCode: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [done, setDone] = useState(null);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (form.password.length < 8) return setError('Password must be at least 8 characters');
    setBusy(true);
    setError(null);
    try {
      const res = await api.signup({ ...form, email: form.email.trim(), companyCode: form.companyCode.trim() });
      setDone(`Account created for ${res.organization.name}. A reviewer must approve it before you can sign in.`);
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
    return undefined;
  };

  return (
    <div className="auth-page">
      <form className="card auth-card" onSubmit={submit}>
        <h1>Join your company</h1>
        <p className="muted">Ask a reviewer for your company code.</p>
        {done ? (
          <>
            <SuccessBanner text={done} />
            <Link className="btn btn-primary" to="/login">Back to sign in</Link>
          </>
        ) : (
          <>
            <label htmlFor="name">Full name</label>
            <input id="name" required minLength={2} value={form.name} onChange={set('name')} />
            <label htmlFor="email">Work email</label>
            <input id="email" type="email" required value={form.email} onChange={set('email')} />
            <label htmlFor="password">Password (min 8 characters)</label>
            <input id="password" type="password" autoComplete="new-password" required value={form.password} onChange={set('password')} />
            <label htmlFor="code">Company code</label>
            <input id="code" required value={form.companyCode} onChange={set('companyCode')} />
            <ErrorBanner error={error} />
            <button className="btn btn-primary" type="submit" disabled={busy}>
              {busy ? 'Creating…' : 'Create account'}
            </button>
            <p className="muted small">
              Already have an account? <Link to="/login">Sign in</Link>
            </p>
          </>
        )}
      </form>
    </div>
  );
}
