#!/usr/bin/env bash
#
# Verify the Vercel edge middleware (vercel/middleware.js) proxies CloudFront transparently:
# same body, same meaningful headers, working conditional requests and redirects. Run after
# any deploy that touches the middleware, terraform/vercel.tf, or CloudFront (terraform/*.tf).
#
# Usage:
#   scripts/verify-proxy.sh <cloudfront-origin-url> <vercel-url>
# Example:
#   scripts/verify-proxy.sh https://d1kyi36a3uxgob.cloudfront.net https://stage.website.montipallidi.it
#
set -euo pipefail

if [ $# -ne 2 ]; then
  echo "Usage: $0 <cloudfront-origin-url> <vercel-url>" >&2
  exit 2
fi

CF="${1%/}"
VC="${2%/}"
CF_HOST="$(node -e "console.log(new URL(process.argv[1]).hostname)" "$CF")"
VC_HOST="$(node -e "console.log(new URL(process.argv[1]).hostname)" "$VC")"

TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

FAIL=0

# Headers that are expected to differ between the origin and the proxy and should not be
# compared: hop-by-hop / CDN-identity headers the middleware deliberately strips, plus a few
# Vercel adds or reorders (see vercel/middleware.js and the plan's documented deltas); headers
# that legitimately vary between any two independent requests to the same origin (age/date
# depend on cache state and time of day, not on the proxy); and content-encoding/length/
# accept-ranges, which describe the wire representation, not the content — Vercel's own edge
# network transparently (re)compresses responses CloudFront left uncompressed (observed on
# tiny files below CloudFront's ~1000-byte compression floor), which is standards-compliant
# and harmless as long as the *decoded* body still matches byte-for-byte (checked separately
# via `curl --compressed`, so body fidelity isn't weakened by ignoring these here).
# No anchors here — they're added once at the call site, in normalize_headers().
IGNORE_HEADERS_REGEX='via|x-cache|x-amz-cf-id|x-amz-cf-pop|x-amz-server-side-encryption|server|alt-svc|x-vercel-id|date|age|cache-control|vary|content-encoding|content-length|accept-ranges'

normalize_headers() {
  # lowercase header names, drop the status line and ignored headers, sort for a stable diff.
  # Also undo the middleware's intentional CSP rewrite (it injects " https://$CF_HOST" into
  # every 'self' directive so cross-origin CloudFront assets load — see middleware.js) so a
  # correctly-rewritten CSP compares equal instead of failing on every single path; and
  # normalize away a weak (W/) etag prefix, since transforming a representation (e.g.
  # recompressing it, as above) correctly downgrades a strong validator to a weak one per
  # HTTP semantics — the underlying validator value is still the same object.
  tr -d '\r' | sed -n '2,/^$/p' | sed '/^$/d' \
    | awk -F': ' '{print tolower($1)": "$2}' \
    | sed "s| https://$CF_HOST||g" \
    | sed -E 's/^etag: W\//etag: /' \
    | grep -Ev "^($IGNORE_HEADERS_REGEX):" \
    | sort
}

check_path() {
  local path="$1"
  local cf_body="$TMP/cf_body" vc_body="$TMP/vc_body"
  local cf_headers="$TMP/cf_headers" vc_headers="$TMP/vc_headers"

  local cf_status vc_status
  cf_status=$(curl -sS -o "$cf_body" -D "$cf_headers" --compressed -w '%{http_code}' "$CF$path")
  vc_status=$(curl -sS -o "$vc_body" -D "$vc_headers" --compressed -w '%{http_code}' "$VC$path")

  local ok=1

  if [ "$cf_status" != "$vc_status" ]; then
    echo "  [FAIL] $path: status differs (cloudfront=$cf_status vercel=$vc_status)"
    ok=0
  fi

  if ! cmp -s "$cf_body" "$vc_body"; then
    echo "  [FAIL] $path: body differs ($(wc -c < "$cf_body") vs $(wc -c < "$vc_body") bytes)"
    ok=0
  fi

  local hdr_diff
  hdr_diff=$(diff <(normalize_headers < "$cf_headers") <(normalize_headers < "$vc_headers") || true)
  if [ -n "$hdr_diff" ]; then
    echo "  [FAIL] $path: headers differ"
    echo "$hdr_diff" | sed 's/^/    /'
    ok=0
  fi

  if [ "$ok" = 1 ]; then
    echo "  [OK]   $path (status=$cf_status, $(wc -c < "$cf_body") bytes)"
  else
    FAIL=1
  fi
}

echo "Comparing $VC (proxy) against $CF (origin)"
echo

echo "Body + header parity:"
for path in / /en /de /ru /privacy-policy /en/privacy-policy /this-path-does-not-exist-xyz /robots.txt; do
  check_path "$path"
done
echo

echo "Conditional request (If-None-Match -> 304):"
etag=$(curl -sS -D - -o /dev/null --compressed "$VC/" | tr -d '\r' | awk -F': ' 'tolower($1)=="etag"{print $2}')
if [ -n "$etag" ]; then
  cond_status=$(curl -sS -o /dev/null -w '%{http_code}' -H "If-None-Match: $etag" "$VC/")
  if [ "$cond_status" = "304" ]; then
    echo "  [OK]   If-None-Match: $etag -> 304"
  else
    echo "  [FAIL] If-None-Match: $etag -> $cond_status (expected 304)"
    FAIL=1
  fi
else
  echo "  [FAIL] no etag returned on $VC/ — cannot test conditional requests"
  FAIL=1
fi
echo

echo "www -> apex redirect (best-effort; skipped if www.$VC_HOST doesn't resolve):"
# curl already writes "000" via -w on connection/DNS failure; `|| true` just stops `set -e`
# from aborting the script on curl's non-zero exit in that case.
www_status=$(curl -sS -o /dev/null -w '%{http_code}' "https://www.$VC_HOST/" 2>/dev/null) || true
www_status="${www_status:-000}"
if [ "$www_status" = "000" ]; then
  echo "  [SKIP] https://www.$VC_HOST/ did not resolve/connect"
elif [ "$www_status" = "301" ]; then
  location=$(curl -sS -o /dev/null -D - "https://www.$VC_HOST/" | tr -d '\r' | awk -F': ' 'tolower($1)=="location"{print $2}')
  echo "  [OK]   https://www.$VC_HOST/ -> 301 $location"
else
  echo "  [FAIL] https://www.$VC_HOST/ -> $www_status (expected 301)"
  FAIL=1
fi
echo

if [ "$FAIL" = 0 ]; then
  echo "All checks passed."
else
  echo "One or more checks FAILED — see [FAIL] lines above." >&2
  exit 1
fi
