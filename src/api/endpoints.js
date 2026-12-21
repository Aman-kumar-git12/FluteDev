// One function per Backend endpoint, so pages never build URLs themselves.
import { request } from './client';

export const api = {
  // auth
  login: (email, password) => request('/auth/login', { method: 'POST', body: { email, password } }),
  signup: (body) => request('/auth/signup', { method: 'POST', body }),
  registerCompany: (body) => request('/auth/register-company', { method: 'POST', body }),
  logout: () => request('/auth/logout', { method: 'POST' }),
  me: () => request('/auth/me'),

  // organisation + members
  updateOrg: (body) => request('/org', { method: 'PATCH', body }),
  getJoinCode: () => request('/org/join-code'),
  rotateJoinCode: () => request('/org/join-code/rotate', { method: 'POST' }),
  listUsers: (status) => request('/users', { params: { status } }),
  updateUser: (id, body) => request(`/users/${id}`, { method: 'PATCH', body }),

  // projects + versions
  listProjects: () => request('/projects'),
  getProject: (id) => request(`/projects/${id}`),
  createProject: (body) => request('/projects', { method: 'POST', body }),
  listVersions: (projectId) => request(`/projects/${projectId}/versions`),
  getVersion: (projectId, n) => request(`/projects/${projectId}/versions/${n}`),
  uploadVersion: (projectId, file) => {
    const form = new FormData();
    form.append('file', file);
    return request(`/projects/${projectId}/versions`, { method: 'POST', form });
  },

  // AI comparisons
  listRuns: (projectId) => request(`/projects/${projectId}/comparisons`),
  runComparison: (projectId, body) => request(`/projects/${projectId}/comparisons`, { method: 'POST', body }),
  retryRun: (runId) => request(`/comparisons/${runId}/retry`, { method: 'POST' }),

  // changes, review, feed
  listChanges: (params) => request('/changes', { params }),
  listProjectChanges: (projectId, params) => request(`/projects/${projectId}/changes`, { params }),
  getChange: (id) => request(`/changes/${id}`),
  decide: (id, decision, comment) => request(`/changes/${id}/decision`, { method: 'POST', body: { decision, comment } }),
  getFeed: (params) => request('/feed', { params }),

  // alerts
  listAlerts: (params) => request('/alerts', { params }),
  markAlertRead: (id) => request(`/alerts/${id}/read`, { method: 'PATCH' }),
  markAllAlertsRead: () => request('/alerts/read-all', { method: 'POST' }),
};
