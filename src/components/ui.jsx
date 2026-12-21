// Small presentational building blocks shared by pages.
export function Loading({ text = 'Loading…' }) {
  return <p className="muted">{text}</p>;
}

export function ErrorBanner({ error, onRetry }) {
  if (!error) return null;
  const message = typeof error === 'string' ? error : error.message;
  return (
    <div className="banner banner-error" role="alert">
      <span>{message}</span>
      {onRetry && (
        <button type="button" className="btn btn-small" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}

export function SuccessBanner({ text, onClose }) {
  if (!text) return null;
  return (
    <div className="banner banner-success" role="status">
      <span>{text}</span>
      {onClose && (
        <button type="button" className="btn-link" onClick={onClose}>
          Dismiss
        </button>
      )}
    </div>
  );
}

export function Empty({ children }) {
  return <p className="empty">{children}</p>;
}

const STATUS_CLASS = {
  PENDING: 'badge-amber',
  RUNNING: 'badge-blue',
  APPROVED: 'badge-green',
  DONE: 'badge-green',
  ACTIVE: 'badge-green',
  REJECTED: 'badge-red',
  FAILED: 'badge-red',
};

export function StatusBadge({ status }) {
  return <span className={`badge ${STATUS_CLASS[status] || ''}`}>{status}</span>;
}

export function Badge({ children, tone = '' }) {
  return <span className={`badge ${tone}`}>{children}</span>;
}

export function Section({ title, actions, children }) {
  return (
    <section className="card">
      <div className="card-head">
        <h2>{title}</h2>
        {actions && <div className="card-actions">{actions}</div>}
      </div>
      {children}
    </section>
  );
}

export function NoAccess() {
  return <ErrorBanner error="This page is not available for your role." />;
}
