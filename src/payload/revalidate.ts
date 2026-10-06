import { revalidatePath, revalidateTag } from 'next/cache';
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from 'payload';

// Every published change refreshes the landing page and the directories. Seeding passes
// context.disableRevalidate because it runs outside a Next request.
const refresh = (context: Record<string, unknown>) => {
  if (context?.disableRevalidate) return;
  try {
    // Drop the cached content immediately so the next request renders the new version.
    revalidateTag('content', { expire: 0 });
    revalidatePath('/');
    revalidatePath('/members');
    revalidatePath('/events');
    revalidatePath('/history');
  } catch {
    // Outside a Next.js request there is nothing to revalidate.
  }
};

export const revalidateAfterChange: CollectionAfterChangeHook = ({ doc, req }) => {
  refresh(req.context);
  return doc;
};
export const revalidateAfterDelete: CollectionAfterDeleteHook = ({ doc, req }) => {
  refresh(req.context);
  return doc;
};
export const revalidateGlobal: GlobalAfterChangeHook = ({ doc, req }) => {
  refresh(req.context);
  return doc;
};
