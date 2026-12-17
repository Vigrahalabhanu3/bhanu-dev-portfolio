interface Env {
  MAKE_WEBHOOK_URL: string;
}

interface Context {
  request: Request;
  env: Env;
}

export async function onRequestPost({ request, env }: Context): Promise<Response> {
  const json = (body: object, status: number) => Response.json(body, { status });
  if (!env.MAKE_WEBHOOK_URL) {
    return json({ success: false, message: 'Contact service is not configured.' }, 503);
  }
  if (request.headers.get('Origin') !== new URL(request.url).origin) {
    return json({ success: false, message: 'Invalid origin.' }, 403);
  }
  const length = Number(request.headers.get('Content-Length') || 0);
  if (length > 16384) return json({ success: false, message: 'Message too large.' }, 413);
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== 'object') return json({ success: false }, 400);
    const data = body as Record<string, unknown>;
    const keys = ['name', 'email', 'subject', 'message'] as const;
    if (keys.some(key => typeof data[key] !== 'string' || !(data[key] as string).trim())) {
      return json({ success: false, message: 'All fields are required.' }, 400);
    }
    const payload = Object.fromEntries(keys.map(key => [key, (data[key] as string).trim()]));
    if (JSON.stringify(payload).length > 12000 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      return json({ success: false, message: 'Invalid contact details.' }, 400);
    }
    const response = await fetch(env.MAKE_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!response.ok) return json({ success: false, message: 'Delivery failed.' }, 502);
    const result = await response.json() as { success?: boolean; message?: string };
    if (result.success !== true) return json({ success: false, message: 'Delivery could not be confirmed.' }, 502);
    return json({ success: true, message: result.message || 'Message sent successfully.' }, 200);
  } catch {
    return json({ success: false, message: 'Contact service unavailable.' }, 502);
  }
}
