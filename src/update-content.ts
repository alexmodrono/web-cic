import { getPayload } from 'payload';
import config from './payload.config';
import { refreshContent } from './payload/content-refresh';

const payload = await getPayload({ config });
await refreshContent(payload);
console.log('Content updated. Restart the local server to clear cached content.');
await payload.destroy();
