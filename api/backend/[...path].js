const REQUEST_HEADERS_TO_SKIP = new Set([
  'connection',
  'content-length',
  'host',
  'transfer-encoding',
]);

const RESPONSE_HEADERS_TO_SKIP = new Set([
  'connection',
  'content-encoding',
  'content-length',
  'transfer-encoding',
]);

export default async function handler(req, res) {
  const backendUrl = process.env.BASE_URL;

  if (!backendUrl) {
    return res.status(500).json({ message: 'BASE_URL is not configured' });
  }

  try {
    const requestUrl = new URL(req.url, 'http://localhost');
    const backendPath = requestUrl.pathname.replace(/^\/api\/backend(?=\/|$)/, '') || '/';
    const targetUrl = new URL(`${backendPath}${requestUrl.search}`, backendUrl);
    const headers = new Headers();

    Object.entries(req.headers || {}).forEach(([name, value]) => {
      if (value !== undefined && !REQUEST_HEADERS_TO_SKIP.has(name.toLowerCase())) {
        headers.set(name, Array.isArray(value) ? value.join(', ') : value);
      }
    });

    const hasBody = !['GET', 'HEAD'].includes(req.method);
    const body = hasBody && req.body !== undefined
      ? (typeof req.body === 'string' || Buffer.isBuffer(req.body)
        ? req.body
        : JSON.stringify(req.body))
      : undefined;

    const backendResponse = await fetch(targetUrl, {
      method: req.method,
      headers,
      body,
    });

    res.status(backendResponse.status);

    const setCookieHeaders = backendResponse.headers.getSetCookie?.();
    backendResponse.headers.forEach((value, name) => {
      if (
        !RESPONSE_HEADERS_TO_SKIP.has(name.toLowerCase()) &&
        !(name.toLowerCase() === 'set-cookie' && setCookieHeaders?.length)
      ) {
        res.setHeader(name, value);
      }
    });

    if (setCookieHeaders?.length) {
      res.setHeader('set-cookie', setCookieHeaders);
    }

    return res.send(Buffer.from(await backendResponse.arrayBuffer()));
  } catch (error) {
    console.error('Backend proxy request failed:', error);
    return res.status(502).json({ message: 'Backend request failed' });
  }
}
