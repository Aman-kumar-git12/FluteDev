import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../api/endpoints';
import { onUnauthorized } from '../api/client';
import { permissionsFor } from '../utils/roles';

const AuthContext = createContext(null);

// Applies the organisation's branding (config-driven, no code per client).
function applyBranding(org) {
  const color = org?.branding?.primaryColor || '#0b7285';
  document.documentElement.style.setProperty('--brand', color);
  document.title = org ? `${org.name} · Project Change Desk` : 'Project Change Desk';
}

export function AuthProvider({ children }) {
  const [state, setState] = useState({ loading: true, user: null, org: null, capabilities: null });

  const setSession = useCallback((user, org, capabilities = null) => {
    applyBranding(org);
    setState({ loading: false, user, org, capabilities });
  }, []);

  // Re-read the session, e.g. after the owner changes company settings.
  const refresh = useCallback(
    () => api.me().then((d) => setSession(d.user, d.organization, d.capabilities)),
    [setSession],
  );

  useEffect(() => {
    api
      .me()
      .then((d) => setSession(d.user, d.organization, d.capabilities))
      .catch(() => setSession(null, null));
    return onUnauthorized(() => setSession(null, null));
  }, [setSession]);

  const login = useCallback(
    async (email, password) => {
      const d = await api.login(email, password);
      setSession(d.user, d.organization, d.capabilities);
    },
    [setSession],
  );

  // Owner / Manager creating a new company: the Backend signs them in straight away.
  const registerCompany = useCallback(
    async (body) => {
      const d = await api.registerCompany(body);
      setSession(d.user, d.organization, d.capabilities);
    },
    [setSession],
  );

  const logout = useCallback(async () => {
    await api.logout().catch(() => {});
    setSession(null, null);
  }, [setSession]);

  const value = useMemo(
    () => ({
      ...state,
      login,
      logout,
      registerCompany,
      refresh,
      can: permissionsFor(state.user, state.org, state.capabilities),
    }),
    [state, login, logout, registerCompany, refresh],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
