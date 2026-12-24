import { onRequestPost } from '../functions/api/contact';

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  MAKE_WEBHOOK_URL?: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);

    if (pathname === '/api/contact') {
      if (request.method !== 'POST') {
        return Response.json({ success: false, message: 'Method not allowed.' }, {
          status: 405,
          headers: { Allow: 'POST' },
        });
      }
      return onRequestPost({ request, env: { MAKE_WEBHOOK_URL: env.MAKE_WEBHOOK_URL || '' } });
    }

    if (pathname.startsWith('/api/')) {
      return Response.json({ success: false, message: 'Not found.' }, { status: 404 });
    }

    return env.ASSETS.fetch(request);
  },
};
