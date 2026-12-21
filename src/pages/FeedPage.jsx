import { useState } from 'react';
import { api } from '../api/endpoints';
import { useAsync } from '../hooks/useAsync';
import ChangeCard from '../components/ChangeCard';
import { Empty, ErrorBanner, Loading, Section } from '../components/ui';

// Approved-change feed: the changes that are now "current". Visible to every role.
export default function FeedPage() {
  const [projectId, setProjectId] = useState('');
  const [department, setDepartment] = useState('');
  const projects = useAsync(() => api.listProjects(), []);
  const feed = useAsync(() => api.getFeed({ projectId, department }), [projectId, department]);

  return (
    <>
      <h1>Approved changes</h1>
      <Section
        title="Feed"
        actions={
          <div className="row">
            <select value={projectId} onChange={(e) => setProjectId(e.target.value)}>
              <option value="">All projects</option>
              {projects.data?.projects.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
            <select value={department} onChange={(e) => setDepartment(e.target.value)}>
              <option value="">All departments</option>
              <option value="MARKETING">Marketing</option>
              <option value="SALES">Sales</option>
            </select>
          </div>
        }
      >
        <ErrorBanner error={feed.error} onRetry={feed.reload} />
        {feed.loading && !feed.data && <Loading />}
        {feed.data?.changes.length === 0 && <Empty>No approved changes yet.</Empty>}
        {feed.data?.changes.map((c) => <ChangeCard key={c.id} change={c} showProject />)}
      </Section>
    </>
  );
}
