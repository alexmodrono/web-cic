import type { Access, FieldAccess, PayloadRequest } from 'payload';

// Three roles. Admins manage people and settings, editors publish content,
// contributors write drafts that an editor or admin then publishes.
export type Role = 'admin' | 'editor' | 'contributor';

const roleOf = (req: PayloadRequest): Role | null => (req.user as { role?: Role } | null)?.role ?? null;

export const isAdmin: Access = ({ req }) => roleOf(req) === 'admin';
export const isAdminField: FieldAccess = ({ req }) => roleOf(req) === 'admin';
export const isEditor: Access = ({ req }) => ['admin', 'editor'].includes(roleOf(req) ?? '');
export const isStaff: Access = ({ req }) => Boolean(req.user);

/** Anyone may read published content; signed-in staff may also read drafts. */
export const publishedOrStaff: Access = ({ req }) => (req.user ? true : { _status: { equals: 'published' } });

/** Editors and admins may save anything. Contributors may save drafts but not publish. */
export const canWriteContent: Access = ({ req, data }) => {
  const role = roleOf(req);
  if (role === 'admin' || role === 'editor') return true;
  if (role === 'contributor') return (data as { _status?: string } | undefined)?._status !== 'published';
  return false;
};

/** Admins may manage every account; everyone else only their own. */
export const selfOrAdmin: Access = ({ req }) => {
  if (roleOf(req) === 'admin') return true;
  if (req.user) return { id: { equals: req.user.id } };
  return false;
};
