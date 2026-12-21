import { Fragment, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../api/endpoints';
import { useAsync } from '../hooks/useAsync';
import { useAuth } from '../context/AuthContext';
import ChangeCard from '../components/ChangeCard';
import { Empty, ErrorBanner, Loading, Section, StatusBadge, SuccessBanner } from '../components/ui';
import { formatBytes, formatDate, validateUploadFile } from '../utils/format';

// ---------- current approved values ----------
function CurrentValues({ project }) {
  const entries = Object.values(project.currentValues || {});
  return (
    <Section title="Current approved values">
      {entries.length === 0 ? (
        <Empty>No approved changes yet. Values become current only after a reviewer approves them.</Empty>
      ) : (
        <table>
          <thead>
            <tr><th>Field</th><th>Current value</th><th>Approved</th></tr>
          </thead>
          <tbody>
            {entries.map((v) => (
              <tr key={v.field}>
                <td>{v.field}</td>
                <td><strong>{v.value}</strong></td>
                <td>{formatDate(v.approvedAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </Section>
  );
}

// ---------- versions + upload ----------
function UploadForm({ projectId, onUploaded }) {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [ok, setOk] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    const problem = validateUploadFile(file);
    if (problem) return setError(problem);
    setBusy(true);
    setError(null);
    setOk(null);
    try {
      const { version } = await api.uploadVersion(projectId, file);
      setOk(`Saved as version ${version.versionNumber}.`);
      setFile(null);
      if (inputRef.current) inputRef.current.value = '';
      onUploaded();
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
    return undefined;
  };

  return (
    <form className="upload" onSubmit={submit}>
      <input ref={inputRef} type="file" accept=".txt,.pdf,text/plain,application/pdf" onChange={(e) => setFile(e.target.files[0] || null)} />
      <button className="btn btn-primary" type="submit" disabled={busy || !file}>
        {busy ? 'Uploading…' : 'Upload new version'}
      </button>
      <small className="muted">TXT or text-based PDF, max 2 MB. Previous versions are never overwritten.</small>
      <ErrorBanner error={error} />
      <SuccessBanner text={ok} onClose={() => setOk(null)} />
    </form>
  );
}

function Versions({ projectId, versions, canUpload, onUploaded }) {
  const [open, setOpen] = useState(null);
  const [content, setContent] = useState({});
  const [error, setError] = useState(null);

  const toggle = async (n) => {
    if (open === n) return setOpen(null);
    setOpen(n);
    if (!content[n]) {
      try {
        const { version } = await api.getVersion(projectId, n);
        setContent((c) => ({ ...c, [n]: version.content }));
      } catch (e) {
        setError(e);
      }
    }
    return undefined;
  };

  return (
    <Section title="Document versions">
      {canUpload && <UploadForm projectId={projectId} onUploaded={onUploaded} />}
      <ErrorBanner error={error} />
      {versions.length === 0 ? (
        <Empty>No versions uploaded yet.</Empty>
      ) : (
        <table>
          <thead>
            <tr><th>Version</th><th>File</th><th>Uploaded by</th><th>When</th><th>Size</th><th /></tr>
          </thead>
          <tbody>
            {versions.map((v) => (
              <Fragment key={v.id}>
                <tr>
                  <td><strong>v{v.versionNumber}</strong></td>
                  <td>{v.originalFilename}</td>
                  <td>{v.uploadedBy?.name || '-'}</td>
                  <td>{formatDate(v.createdAt)}</td>
                  <td>{formatBytes(v.sizeBytes)}</td>
                  <td>
                    <button type="button" className="btn-link" onClick={() => toggle(v.versionNumber)}>
                      {open === v.versionNumber ? 'Hide' : 'View'}
                    </button>
                  </td>
                </tr>
                {open === v.versionNumber && (
                  <tr>
                    <td colSpan={6}><pre className="doc">{content[v.versionNumber] ?? 'Loading…'}</pre></td>
                  </tr>
                )}
              </Fragment>
            ))}
          </tbody>
        </table>
      )}
    </Section>
  );
}

// ---------- AI comparison ----------
function Comparisons({ projectId, versions, can, onChangesUpdated }) {
  const runs = useAsync(() => api.listRuns(projectId), [projectId]);
  const numbers = versions.map((v) => v.versionNumber).sort((a, b) => b - a);
  const [toV, setToV] = useState('');
  const [fromV, setFromV] = useState('');
  const [busy, setBusy] = useState(null);
  const [error, setError] = useState(null);
  const [info, setInfo] = useState(null);

  const to = Number(toV) || numbers[0];
  const from = Number(fromV) || numbers.find((n) => n < to);

  const handleResult = (promise, label) => {
    setBusy(label);
    setError(null);
    setInfo(null);
    return promise
      .then((res) => {
        setInfo(
          res.reused
            ? 'These two versions were already compared. Showing the existing result (no extra AI cost).'
            : `AI comparison finished: ${res.run.changeCount} change(s) sent for review.`,
        );
      })
      .catch((err) => {
        // 502 = the AI failed; the run is saved as FAILED and can be retried.
        // Show the run's own reason (timeout, Agent unreachable, wrong key...) instead of "Request failed (502)".
        const reason = err.data?.run?.error || err.message;
        setError(err.data?.run ? `${reason}. Your versions are safe. You can retry.` : err);
      })
      .finally(() => {
        setBusy(null);
        runs.reload();
        onChangesUpdated();
      });
  };

  if (!can.viewRuns) return null;
  return (
    <Section title="AI comparison">
      {can.compare && (
        numbers.length < 2 ? (
          <Empty>Upload at least two versions to run an AI comparison.</Empty>
        ) : (
          <div className="row">
            <label>Compare</label>
            <select value={from || ''} onChange={(e) => setFromV(e.target.value)}>
              {numbers.filter((n) => n < to).map((n) => <option key={n} value={n}>v{n}</option>)}
            </select>
            <label>with</label>
            <select value={to} onChange={(e) => { setToV(e.target.value); setFromV(''); }}>
              {numbers.filter((n) => n > Math.min(...numbers)).map((n) => <option key={n} value={n}>v{n}</option>)}
            </select>
            <button
              type="button"
              className="btn btn-primary"
              disabled={!!busy || !from}
              onClick={() => handleResult(api.runComparison(projectId, { fromVersion: from, toVersion: to }), 'run')}
            >
              {busy === 'run' ? 'AI is comparing… (up to 30s)' : 'Run AI comparison'}
            </button>
          </div>
        )
      )}
      <ErrorBanner error={error} />
      <SuccessBanner text={info} onClose={() => setInfo(null)} />

      <ErrorBanner error={runs.error} onRetry={runs.reload} />
      {runs.data?.runs.length > 0 && (
        <table>
          <thead>
            <tr><th>Versions</th><th>Status</th><th>Changes</th><th>Attempts</th><th>Tokens</th><th>When</th><th /></tr>
          </thead>
          <tbody>
            {runs.data.runs.map((r) => (
              <tr key={r.id}>
                <td>v{r.fromVersion} → v{r.toVersion}</td>
                <td>
                  <StatusBadge status={r.status} />
                  {r.error && <div className="small error-text">{r.error}</div>}
                </td>
                <td>{r.status === 'DONE' ? r.changeCount : '-'}</td>
                <td>{r.attempts}</td>
                <td>{r.tokensIn + r.tokensOut || '-'}</td>
                <td>{formatDate(r.createdAt)}</td>
                <td>
                  {can.compare && r.status === 'FAILED' && (
                    <button type="button" className="btn btn-small" disabled={!!busy} onClick={() => handleResult(api.retryRun(r.id), r.id)}>
                      {busy === r.id ? 'Retrying…' : 'Retry'}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </Section>
  );
}

// ---------- changes of this project ----------
function ProjectChanges({ projectId, can, version }) {
  const statuses = can.viewPending ? ['', 'PENDING', 'APPROVED', 'REJECTED'] : ['APPROVED'];
  const [status, setStatus] = useState(statuses[0]);
  const changes = useAsync(() => api.listProjectChanges(projectId, { status }), [projectId, status, version]);

  return (
    <Section
      title="Changes"
      actions={
        <div className="tabs">
          {statuses.map((s) => (
            <button key={s || 'all'} type="button" className={status === s ? 'active' : ''} onClick={() => setStatus(s)}>
              {s ? s.charAt(0) + s.slice(1).toLowerCase() : 'All'}
            </button>
          ))}
        </div>
      }
    >
      <ErrorBanner error={changes.error} onRetry={changes.reload} />
      {changes.loading && !changes.data && <Loading />}
      {changes.data?.changes.length === 0 && <Empty>No changes here.</Empty>}
      {changes.data?.changes.map((c) => <ChangeCard key={c.id} change={c} />)}
    </Section>
  );
}

export default function ProjectPage() {
  const { id } = useParams();
  const { can } = useAuth();
  const project = useAsync(() => api.getProject(id), [id]);
  const versions = useAsync(() => api.listVersions(id), [id]);
  const [changesVersion, setChangesVersion] = useState(0);

  if (project.error) return <ErrorBanner error={project.error.status === 404 ? 'Project not found.' : project.error} />;
  if (!project.data || !versions.data) return <Loading />;
  const p = project.data.project;

  return (
    <>
      <h1>{p.name}</h1>
      {p.description && <p className="muted">{p.description}</p>}
      <CurrentValues project={p} />
      <Versions projectId={id} versions={versions.data.versions} canUpload={can.upload} onUploaded={versions.reload} />
      <Comparisons
        projectId={id}
        versions={versions.data.versions}
        can={can}
        onChangesUpdated={() => setChangesVersion((n) => n + 1)}
      />
      <ProjectChanges projectId={id} can={can} version={changesVersion} />
    </>
  );
}
