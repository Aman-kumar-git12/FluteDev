import { Link, useParams } from 'react-router-dom';
import { api } from '../api/endpoints';
import { useAsync } from '../hooks/useAsync';
import { useAuth } from '../context/AuthContext';
import ChangeCard from '../components/ChangeCard';
import ReviewForm from '../components/ReviewForm';
import { Empty, ErrorBanner, Loading, Section, StatusBadge } from '../components/ui';
import { formatDate } from '../utils/format';

export default function ChangeDetailPage() {
  const { id } = useParams();
  const { can } = useAuth();
  const { data, error, loading, reload } = useAsync(() => api.getChange(id), [id]);

  if (error) return <ErrorBanner error={error.status === 404 ? 'Change not found.' : error} onRetry={reload} />;
  if (loading && !data) return <Loading />;
  const change = data.change;

  return (
    <>
      <p>
        <Link to={`/projects/${change.projectId}`}>← {change.projectName || 'Project'}</Link>
      </p>
      <h1>{change.field}</h1>
      <ChangeCard change={change}>
        {can.review && change.status === 'PENDING' && <ReviewForm change={change} onDecided={reload} />}
      </ChangeCard>
      <Section title="Decision history">
        {change.decisions.length === 0 ? (
          <Empty>No decisions yet.</Empty>
        ) : (
          <table>
            <thead>
              <tr><th>Decision</th><th>Reviewer</th><th>Comment</th><th>When</th></tr>
            </thead>
            <tbody>
              {change.decisions.map((d) => (
                <tr key={d.id}>
                  <td><StatusBadge status={d.decision === 'APPROVE' ? 'APPROVED' : 'REJECTED'} /></td>
                  <td>{d.reviewer?.name || '-'}</td>
                  <td>{d.comment || <span className="muted">—</span>}</td>
                  <td>{formatDate(d.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Section>
    </>
  );
}
