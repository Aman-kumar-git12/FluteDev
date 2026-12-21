import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/endpoints';
import { useAsync } from '../hooks/useAsync';
import { useAuth } from '../context/AuthContext';
import { Badge, Empty, ErrorBanner, Loading, Section } from '../components/ui';

function NewProjectForm({ onCreated }) {
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const { project } = await api.createProject({ name: name.trim() });
      setName('');
      onCreated(project);
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="row" onSubmit={submit}>
      <input placeholder="New project name" required minLength={2} value={name} onChange={(e) => setName(e.target.value)} />
      <button className="btn" type="submit" disabled={busy}>Add project</button>
      <ErrorBanner error={error} />
    </form>
  );
}

export default function ProjectsPage() {
  const { org, can } = useAuth();
  const { data, error, loading, reload } = useAsync(() => api.listProjects(), []);

  return (
    <>
      <h1>{org.name} projects</h1>
      {org.branding?.tagline && <p className="muted">{org.branding.tagline}</p>}
      <Section title="Projects" actions={can.createProject && <NewProjectForm onCreated={reload} />}>
        <ErrorBanner error={error} onRetry={reload} />
        {loading && !data && <Loading />}
        {data && data.projects.length === 0 && <Empty>No projects yet.</Empty>}
        <div className="grid">
          {data?.projects.map((p) => (
            <Link key={p.id} to={`/projects/${p.id}`} className="tile">
              <h3>{p.name}</h3>
              <p className="muted">{p.description || '—'}</p>
              <div className="chips">
                <Badge>{p.versionCount} version{p.versionCount === 1 ? '' : 's'}</Badge>
                {p.pendingChanges > 0 && <Badge tone="badge-amber">{p.pendingChanges} pending</Badge>}
                <Badge tone="badge-green">{Object.keys(p.currentValues).length} approved values</Badge>
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
