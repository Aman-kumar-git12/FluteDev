import { useState } from 'react';
import { api } from '../api/endpoints';
import { useAsync } from '../hooks/useAsync';
import { useAuth } from '../context/AuthContext';
import ChangeCard from '../components/ChangeCard';
import ReviewForm from '../components/ReviewForm';
import { Empty, ErrorBanner, Loading, NoAccess, Section, SuccessBanner } from '../components/ui';

// Pending-review screen. Reviewers decide here; designers can watch what is waiting.
export default function ReviewPage() {
  const { can } = useAuth();
  const pending = useAsync(() => api.listChanges({ status: 'PENDING' }), []);
  const [message, setMessage] = useState(null);

  if (!can.viewPending) return <NoAccess />;

  const decided = (result) => {
    pending.setData((d) => ({ changes: d.changes.filter((c) => c.id !== result.change.id) }));
    const verb = result.decision.decision === 'APPROVE' ? 'Approved' : 'Rejected';
    setMessage(
      `${verb} "${result.change.field}".` +
        (result.alertsCreated ? ` ${result.alertsCreated} department alert(s) sent.` : ''),
    );
  };

  const count = pending.data?.changes.length ?? 0;
  return (
    <>
      <h1>Pending review</h1>
      <p className="muted">
        Only approved changes become current and appear in the approved feed.
        {can.requireComment && ' Your organisation requires a comment for each decision.'}
      </p>
      <SuccessBanner text={message} onClose={() => setMessage(null)} />
      <Section title={`Waiting for a decision (${count})`}>
        <ErrorBanner error={pending.error} onRetry={pending.reload} />
        {pending.loading && !pending.data && <Loading />}
        {pending.data && count === 0 && <Empty>Nothing to review right now.</Empty>}
        {pending.data?.changes.map((c) => (
          <ChangeCard key={c.id} change={c} showProject>
            {can.review && <ReviewForm change={c} onDecided={decided} />}
          </ChangeCard>
        ))}
      </Section>
    </>
  );
}
