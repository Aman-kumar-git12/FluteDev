import { useEffect, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../api/endpoints';
import { titleCase } from '../utils/format';
import { initials } from './ui';

const ALERT_POLL_MS = 30000;

export default function Layout() {
  const { user, org, can, logout } = useAuth();
  const navigate = useNavigate();
  const [unread, setUnread] = useState(0);

  // Light polling keeps the alert badge fresh without websockets.
  useEffect(() => {
    let alive = true;
    const load = () =>
      api
        .listAlerts({ unread: 'true' })
        .then((d) => alive && setUnread(d.unreadCount))
        .catch(() => {});
    load();
    const t = setInterval(load, ALERT_POLL_MS);
    window.addEventListener('alerts-changed', load);
    return () => {
      alive = false;
      clearInterval(t);
      window.removeEventListener('alerts-changed', load);
    };
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          {org.branding?.logoUrl ? <img src={org.branding.logoUrl} alt="" className="logo" /> : <span className="logo-dot">{initials(org.name).slice(0, 1)}</span>}
          <div>
            <strong>{org.name}</strong>
            <small>Project Change Desk</small>
          </div>
        </div>
        <nav className="nav">
          <NavLink to="/projects">Projects</NavLink>
          {can.viewPending && <NavLink to="/review">{can.review ? 'Pending review' : 'Pending changes'}</NavLink>}
          <NavLink to="/feed">Approved feed</NavLink>
          <NavLink to="/alerts">
            Alerts {unread > 0 && <span className="count">{unread}</span>}
          </NavLink>
          {can.manageTeam && <NavLink to="/team">Team</NavLink>}
          {can.editSettings && <NavLink to="/settings">Settings</NavLink>}
        </nav>
        <div className="user">
          <span className="user-meta">
            <strong>{user.name}</strong>
            <small>{titleCase(user.role)}</small>
          </span>
          <span className="avatar" aria-hidden="true">{initials(user.name)}</span>
          <button type="button" className="btn btn-small btn-ghost" onClick={handleLogout}>
            Sign out
          </button>
        </div>
      </header>
      <main className="container">
        <Outlet />
      </main>
    </div>
  );
}
