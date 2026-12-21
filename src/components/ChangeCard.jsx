import { Link } from 'react-router-dom';
import { Badge, StatusBadge } from './ui';
import { formatDate, titleCase } from '../utils/format';

// One AI-detected change: old -> new, evidence from both versions, impact, and a clear
// "inferred / uncertain" label when the evidence could not be verified.
export default function ChangeCard({ change, showProject = false, children }) {
  return (
    <article className={`change ${change.isInferred ? 'change-inferred' : ''}`}>
      <div className="change-head">
        <div>
          <h3>
            <Link to={`/changes/${change.id}`}>{change.field}</Link>
          </h3>
          {showProject && change.projectName && <small className="muted">{change.projectName}</small>}
        </div>
        <div className="chips">
          {change.isInferred && <Badge tone="badge-amber">Inferred / uncertain</Badge>}
          <StatusBadge status={change.status} />
        </div>
      </div>

      <div className="diff">
        <div>
          <label>Old value</label>
          <div className="value old">{change.oldValue || '(not set)'}</div>
        </div>
        <span className="arrow">→</span>
        <div>
          <label>New value</label>
          <div className="value new">{change.newValue || '(removed)'}</div>
        </div>
      </div>

      <div className="evidence">
        <div>
          <label>Evidence – previous version</label>
          <blockquote>{change.evidenceOld || '—'}</blockquote>
        </div>
        <div>
          <label>Evidence – new version</label>
          <blockquote>{change.evidenceNew || '—'}</blockquote>
        </div>
      </div>

      <div className="impact">
        <div>
          <label>Affected</label>
          <div className="chips">
            {change.departments.map((d) => (
              <Badge key={d} tone="badge-blue">
                {titleCase(d)}
              </Badge>
            ))}
          </div>
        </div>
        <div className="grow">
          <label>Suggested action</label>
          <p>{change.suggestedAction}</p>
        </div>
        <div>
          <label>Confidence</label>
          <p>{Math.round((change.confidence ?? 0) * 100)}%</p>
        </div>
      </div>

      {change.isInferred && change.inferenceNotes?.length > 0 && (
        <ul className="notes">
          {change.inferenceNotes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      )}

      <small className="muted">
        Detected {formatDate(change.createdAt)}
        {change.decidedAt ? ` · decided ${formatDate(change.decidedAt)}` : ''}
      </small>
      {children}
    </article>
  );
}
