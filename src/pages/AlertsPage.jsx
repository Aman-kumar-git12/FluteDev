import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/endpoints';
import { useAsync } from '../hooks/useAsync';
import { Badge, Empty, ErrorBanner, Loading, Section } from '../components/ui';
import { formatDate, titleCase } from '../utils/format';

// In-app alerts created when a reviewer approves a change for your department.
export default function AlertsPage() {
  const [unreadOnly, setUnreadOnly] = useState(false);
  const alerts = useAsync(() => api.listAlerts({ unread: unreadOnly ? 'true' : undefined }), [unreadOnly]);
  const [error, setError] = useState(null);

  const changed = () => {
    window.dispatchEvent(new Event('alerts-changed'));
    alerts.reload();
  };
  const markRead = (id) => api.markAlertRead(id).then(changed).catch(setError);
  const markAll = () => api.markAllAlertsRead().then(changed).catch(setError);

  return (
    <>
      <h1>Alerts</h1>
      <Section
        title={`Your department alerts${alerts.data ? ` · ${alerts.data.unreadCount} unread` : ''}`}
        actions={
          <div className="row">
            <label className="check">
              <input type="checkbox" checked={unreadOnly} onChange={(e) => setUnreadOnly(e.target.checked)} /> Unread only
            </label>
            <button type="button" className="btn btn-small" onClick={markAll} disabled={!alerts.data?.unreadCount}>
              Mark all read
            </button>
          </div>
        }
      >
        <ErrorBanner error={alerts.error || error} onRetry={alerts.reload} />
        {alerts.loading && !alerts.data && <Loading />}
        {alerts.data?.alerts.length === 0 && <Empty>No alerts.</Empty>}
        <ul className="alerts">
          {alerts.data?.alerts.map((a) => (
            <li key={a.id} className={a.isRead ? '' : 'unread'}>
              <div className="row">
                <Badge tone="badge-blue">{titleCase(a.department)}</Badge>
                <strong>{a.projectName}</strong>
                <small className="muted">{formatDate(a.createdAt)}</small>
              </div>
              <p>{a.message}</p>
              <div className="row">
                <Link to={`/changes/${a.changeItemId}`}>View change</Link>
                {!a.isRead && (
                  <button type="button" className="btn-link" onClick={() => markRead(a.id)}>
                    Mark as read
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
