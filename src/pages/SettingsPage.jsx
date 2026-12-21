import { useState } from 'react';
import { api } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';
import { ErrorBanner, NoAccess, Section, SuccessBanner } from '../components/ui';
import { APPROVER_ROLE_CHOICES } from '../utils/roles';
import { titleCase } from '../utils/format';

// Company settings - Owner only (the server enforces this too).
export default function SettingsPage() {
  const { org, can, refresh } = useAuth();
  const [form, setForm] = useState({
    name: org.name,
    primaryColor: org.branding?.primaryColor || '#0b7285',
    tagline: org.branding?.tagline || '',
    logoUrl: org.branding?.logoUrl || '',
    reviewerRole: org.approvalSettings?.reviewerRole || 'REVIEWER',
    requireComment: !!org.approvalSettings?.requireComment,
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [ok, setOk] = useState(null);

  if (!can.editSettings) return <NoAccess />;
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const save = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setOk(null);
    try {
      await api.updateOrg({
        name: form.name.trim(),
        branding: { primaryColor: form.primaryColor, tagline: form.tagline.trim(), logoUrl: form.logoUrl.trim() },
        approvalSettings: { reviewerRole: form.reviewerRole, requireComment: form.requireComment },
      });
      await refresh(); // re-applies branding everywhere
      setOk('Settings saved.');
    } catch (err) {
      setError(err.data?.details ? `${err.message}: ${err.data.details.map((d) => d.message).join(', ')}` : err);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <h1>Company settings</h1>
      <form onSubmit={save}>
        <Section title="Company">
          <div className="form-grid">
            <label htmlFor="name">Company name</label>
            <input id="name" required minLength={2} maxLength={100} value={form.name} onChange={set('name')} />
            <label htmlFor="tagline">Tagline</label>
            <input id="tagline" maxLength={120} value={form.tagline} onChange={set('tagline')} />
            <label htmlFor="color">Brand colour</label>
            <div className="row">
              <input id="color" type="color" value={form.primaryColor} onChange={set('primaryColor')} />
              <code>{form.primaryColor}</code>
            </div>
            <label htmlFor="logo">Logo URL (https, optional)</label>
            <input id="logo" type="url" placeholder="https://…" value={form.logoUrl} onChange={set('logoUrl')} />
          </div>
        </Section>
        <Section title="Approval rules">
          <div className="form-grid">
            <label htmlFor="role">Approving role</label>
            <div>
              <select id="role" value={form.reviewerRole} onChange={set('reviewerRole')}>
                {APPROVER_ROLE_CHOICES.map((r) => <option key={r} value={r}>{titleCase(r)}</option>)}
              </select>
              <small className="muted"> Owners and managers can always approve as well.</small>
            </div>
            <label htmlFor="req">Comment required</label>
            <label className="check">
              <input id="req" type="checkbox" checked={form.requireComment} onChange={set('requireComment')} />
              Reviewers must write a comment for every approve / reject
            </label>
          </div>
        </Section>
        <ErrorBanner error={error} />
        <SuccessBanner text={ok} onClose={() => setOk(null)} />
        <button className="btn btn-primary" type="submit" disabled={busy}>
          {busy ? 'Saving…' : 'Save settings'}
        </button>
      </form>
    </>
  );
}
