import { useState } from 'react';
import { api } from '../api/endpoints';
import { useAsync } from '../hooks/useAsync';
import { useAuth } from '../context/AuthContext';
import { ErrorBanner, Loading, NoAccess, Section, StatusBadge } from '../components/ui';
import { ADMIN_ROLES, ROLES } from '../utils/roles';
import { formatDate, titleCase } from '../utils/format';

function JoinCode() {
  const code = useAsync(() => api.getJoinCode(), []);
  const [error, setError] = useState(null);
  const rotate = () => api.rotateJoinCode().then((d) => code.setData(d)).catch(setError);

  return (
    <Section title="Company code for new employees" actions={<button type="button" className="btn btn-small" onClick={rotate}>Generate new code</button>}>
      <ErrorBanner error={code.error || error} />
      {code.data ? (
        <p>
          <code className="joincode">{code.data.joinCode}</code>{' '}
          <small className="muted">valid until {formatDate(code.data.expiresAt)}</small>
        </p>
      ) : (
        <Loading />
      )}
      <small className="muted">New employees sign up with this code and wait here until you activate them and set their role.</small>
    </Section>
  );
}

function MemberRow({ member, isSelf, canGrantAdmin, onSaved }) {
  const [role, setRole] = useState(member.role);
  const isAdminTarget = ADMIN_ROLES.includes(member.role);
  const locked = isSelf || (isAdminTarget && !canGrantAdmin);
  const roleChoices = canGrantAdmin ? ROLES : ROLES.filter((r) => !ADMIN_ROLES.includes(r));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  const save = async (body) => {
    setBusy(true);
    setError(null);
    try {
      await api.updateUser(member.id, body);
      onSaved();
    } catch (e) {
      setError(e);
    } finally {
      setBusy(false);
    }
  };

  return (
    <tr>
      <td>{member.name}{isSelf && <small className="muted"> (you)</small>}</td>
      <td>{member.email}</td>
      <td>
        {locked ? (
          titleCase(member.role)
        ) : (
          <select value={role} disabled={busy} onChange={(e) => setRole(e.target.value)}>
            {roleChoices.map((r) => <option key={r} value={r}>{titleCase(r)}</option>)}
          </select>
        )}
      </td>
      <td><StatusBadge status={member.status} /></td>
      <td>
        {!locked && (
          <div className="row">
            {member.status === 'PENDING' ? (
              <button type="button" className="btn btn-small btn-approve" disabled={busy} onClick={() => save({ status: 'ACTIVE', role })}>
                Activate
              </button>
            ) : (
              <>
                {role !== member.role && (
                  <button type="button" className="btn btn-small" disabled={busy} onClick={() => save({ role })}>Save role</button>
                )}
                <button type="button" className="btn btn-small btn-ghost" disabled={busy} onClick={() => save({ status: 'PENDING' })}>
                  Deactivate
                </button>
              </>
            )}
          </div>
        )}
        <ErrorBanner error={error} />
      </td>
    </tr>
  );
}

export default function TeamPage() {
  const { user, can } = useAuth();
  const users = useAsync(() => api.listUsers(), []);
  if (!can.manageTeam) return <NoAccess />;

  return (
    <>
      <h1>Team</h1>
      <JoinCode />
      <Section title="Members">
        <ErrorBanner error={users.error} onRetry={users.reload} />
        {!users.data ? (
          <Loading />
        ) : (
          <table>
            <thead>
              <tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th /></tr>
            </thead>
            <tbody>
              {users.data.users.map((m) => (
                <MemberRow
                  key={`${m.id}-${m.status}-${m.role}`}
                  member={m}
                  isSelf={m.id === user.id}
                  canGrantAdmin={can.grantAdminRoles}
                  onSaved={users.reload}
                />
              ))}
            </tbody>
          </table>
        )}
      </Section>
    </>
  );
}
