// What the UI shows to each role. This only hides buttons for convenience:
// the Backend enforces every one of these rules again (403 / 404).
export const ROLES = ['OWNER', 'MANAGER', 'DESIGNER', 'REVIEWER', 'MARKETING', 'SALES'];
export const ADMIN_ROLES = ['OWNER', 'MANAGER'];
export const APPROVER_ROLE_CHOICES = ['REVIEWER', 'MANAGER', 'OWNER'];

// `capabilities` comes from the server (/auth/me, /auth/login) for the rules that need
// database knowledge (e.g. "is there an owner?"); the rest follows from the role.
export function permissionsFor(user, org, capabilities) {
  const role = user?.role;
  const caps = capabilities || {};
  const isAdmin = ADMIN_ROLES.includes(role);
  return {
    upload: role === 'DESIGNER',
    compare: role === 'DESIGNER',
    viewRuns: role === 'DESIGNER' || !!caps.approve,
    review: !!caps.approve,
    viewPending: role === 'DESIGNER' || !!caps.approve,
    manageTeam: !!caps.manageTeam,
    editSettings: !!caps.editSettings,
    // Only owner rights may hand out or change Owner/Manager roles.
    grantAdminRoles: !!caps.editSettings,
    createProject: role === 'DESIGNER' || role === 'REVIEWER' || isAdmin,
    requireComment: !!org?.approvalSettings?.requireComment,
  };
}
