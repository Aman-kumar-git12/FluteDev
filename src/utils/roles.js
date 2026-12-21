// What the UI shows to each role. This only hides buttons for convenience:
// the Backend enforces every one of these rules again (403 / 404).
export const ROLES = ['DESIGNER', 'REVIEWER', 'MARKETING', 'SALES'];

export function permissionsFor(user, org) {
  const role = user?.role;
  const reviewerRole = org?.approvalSettings?.reviewerRole || 'REVIEWER';
  const isReviewer = !!role && role === reviewerRole;
  return {
    upload: role === 'DESIGNER',
    compare: role === 'DESIGNER',
    viewRuns: role === 'DESIGNER' || isReviewer,
    review: isReviewer,
    viewPending: role === 'DESIGNER' || isReviewer,
    manageTeam: isReviewer,
    createProject: role === 'DESIGNER' || isReviewer,
    requireComment: !!org?.approvalSettings?.requireComment,
  };
}
