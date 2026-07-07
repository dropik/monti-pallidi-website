// No fallback: a misconfigured deployment must fail loudly (500 on every request) rather
// than silently proxy to a hardcoded origin that may belong to a different environment.
const ORIGIN = process.env.PROXY_ORIGIN;
if (!ORIGIN) {
  throw new Error('PROXY_ORIGIN environment variable is not set');
}
const { hostname: ORIGIN_HOST } = new URL(ORIGIN);

// Headers that only make sense between CloudFront and its own edge network (cache/POP
// diagnostics, hop-by-hop `via`, S3 encryption bookkeeping) or that leak which CDN/server
// answered. Stripped from the response so the origin doesn't show through the proxy.
const STRIP_RESPONSE_HEADERS = [
  'via',
  'x-cache',
  'x-amz-cf-id',
  'x-amz-cf-pop',
  'x-amz-server-side-encryption',
  'server',
  'alt-svc',
];

export default async function middleware(request) {
  const url = new URL(request.url);

  if (url.hostname.startsWith('www.')) {
    const apex = url.hostname.substring(4);
    return Response.redirect(`https://${apex}${url.pathname}${url.search}`, 301);
  }

  // Forward only the request headers that affect what the origin returns: encoding
  // negotiation and cache validators. This lets CloudFront answer 304s and keeps
  // compression negotiation explicit instead of relying on the runtime's fetch defaults.
  const requestHeaders = new Headers({ host: ORIGIN_HOST });
  for (const name of ['accept-encoding', 'if-none-match', 'if-modified-since']) {
    const value = request.headers.get(name);
    if (value) requestHeaders.set(name, value);
  }

  const response = await fetch(`${ORIGIN}${url.pathname}${url.search}`, {
    method: request.method,
    headers: requestHeaders,
    redirect: 'manual',
  });

  const headers = new Headers(response.headers);
  for (const name of STRIP_RESPONSE_HEADERS) {
    headers.delete(name);
  }

  const csp = headers.get('content-security-policy');
  if (csp) {
    headers.set(
      'content-security-policy',
      csp.replaceAll("'self'", `'self' https://${ORIGIN_HOST}`)
    );
  }

  // Body is streamed through untouched (never buffered/decoded) so it stays byte-identical
  // to the origin, including compression: content-encoding/content-length are left as-is.
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export const config = {
  matcher: '/:path*',
};
