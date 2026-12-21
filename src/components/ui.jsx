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

export function initials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return ((parts[0]?.[0] || '') + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase() || '?';
}

// Split-screen frame for the sign-in / sign-up pages.
export function AuthShell({ children }) {
  return (
    <div className="auth-page">
      <aside className="auth-aside">
        <div className="auth-mark">
          <span className="logo-dot">P</span>
          Project Change Desk
        </div>
        <div>
          <h2>Every brief change, reviewed before it reaches the market.</h2>
          <p>Upload a new version, let AI spot what changed, and ship only approved facts to Marketing and Sales.</p>
          <ol className="auth-steps">
            <li><span>1</span>Designers upload TXT or PDF brief versions</li>
            <li><span>2</span>AI detects changes with evidence from both versions</li>
            <li><span>3</span>Reviewers approve or reject — teams get alerted</li>
          </ol>
        </div>
        <p className="auth-foot">Each company's data stays private to that company.</p>
      </aside>
      <main className="auth-main">{children}</main>
    </div>
  );
}
