import { useState } from 'react';
import { api } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';
import { ErrorBanner } from './ui';

// Approve / reject with a comment. The server re-checks the role, organisation,
// "still pending" and "comment required" rules.
export default function ReviewForm({ change, onDecided }) {
  const { can } = useAuth();
  const [comment, setComment] = useState('');
  const [busy, setBusy] = useState(null);
  const [error, setError] = useState(null);

  const submit = async (decision) => {
    if (can.requireComment && !comment.trim()) {
      setError('Your organisation requires a comment for every decision.');
      return;
    }
    setBusy(decision);
    setError(null);
    try {
      const result = await api.decide(change.id, decision, comment.trim());
      window.dispatchEvent(new Event('alerts-changed'));
      onDecided?.(result);
    } catch (e) {
      setError(e);
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="review-form">
      <textarea
        placeholder={can.requireComment ? 'Comment (required)' : 'Comment (optional)'}
        value={comment}
        maxLength={2000}
        onChange={(e) => setComment(e.target.value)}
        rows={2}
      />
      <div className="row">
        <button type="button" className="btn btn-approve" disabled={!!busy} onClick={() => submit('APPROVE')}>
          {busy === 'APPROVE' ? 'Approving…' : 'Approve'}
        </button>
        <button type="button" className="btn btn-reject" disabled={!!busy} onClick={() => submit('REJECT')}>
          {busy === 'REJECT' ? 'Rejecting…' : 'Reject'}
        </button>
      </div>
      <ErrorBanner error={error} />
    </div>
  );
}
