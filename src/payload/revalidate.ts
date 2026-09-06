import { revalidatePath } from 'next/cache';
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from 'payload';

// Every published change refreshes the landing page. Seeding passes
// context.disableRevalidate because it runs outside a Next request.
const refresh = (context: Record<string, unknown>) => {
  if (context?.disableRevalidate) return;
  try {
    revalidatePath('/');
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
