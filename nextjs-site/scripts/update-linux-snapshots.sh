#!/usr/bin/env bash
#
# Regenerate the Linux (-linux.png) Playwright visual baselines inside the pinned
# Playwright container, so they match the GitHub Actions runner pixel-for-pixel.
#
# Why Docker: snapshots are OS-specific (font hinting / anti-aliasing differ), so the
# baselines CI compares against must be produced in the same environment CI uses. The
# `visual-test` CI job runs in this exact image, so generating here keeps them in sync.
#
# Prerequisite: Docker Desktop must be running.
#
# Usage (from anywhere):
#   bash nextjs-site/scripts/update-linux-snapshots.sh
# or via npm (from nextjs-site/):
#   npm run update-linux-snapshots
#
set -euo pipefail

# On Git Bash (Windows) MSYS rewrites POSIX-looking args (e.g. `-w /work` becomes
# `C:/Program Files/Git/work`). Disable that so the container paths pass through verbatim.
# No-ops on Linux/macOS.
export MSYS_NO_PATHCONV=1
export MSYS2_ARG_CONV_EXCL='*'

# Must match @playwright/test in package.json (and the `container:` in ci.yml).
IMAGE="mcr.microsoft.com/playwright:v1.60.0-noble"

# nextjs-site/ — the project root mounted into the container.
DIR="$(cd "$(dirname "$0")/.." && pwd)"

# Persistent volume that shadows node_modules inside the container, so the Linux
# `npm ci` below does NOT overwrite the host's (Windows) node_modules on the bind mount.
# Named (not anonymous) so deps are cached across runs.
NODE_MODULES_VOLUME="monti-pallidi-linux-node-modules"

echo "Generating Linux visual baselines in ${IMAGE} ..."

# Build with the same tokenized placeholders the CI build job uses (ci.yml), then
# substitute the same deterministic dummies the CI visual-test job uses. The maps /
# Turnstile keys only ever appear in requests the test blocks, so their values do not
# affect rendered pixels — they exist purely to keep the build/markup well-formed.
docker run --rm \
  -v "${DIR}:/work" -w /work \
  -v "${NODE_MODULES_VOLUME}:/work/node_modules" \
  -e CI=1 \
  -e NEXT_PUBLIC_EMAIL_API_URL=__NEXT_PUBLIC_EMAIL_API_URL__ \
  -e NEXT_PUBLIC_TURNSTILE_SITE_KEY=__NEXT_PUBLIC_TURNSTILE_SITE_KEY__ \
  -e NEXT_PUBLIC_GOOGLE_MAPS_KEY=__NEXT_PUBLIC_GOOGLE_MAPS_KEY__ \
  -e NEXT_PUBLIC_SITE_URL=https://site-url-placeholder.invalid \
  "${IMAGE}" bash -lc '
    set -euo pipefail
    npm ci
    npm run build
    find out -type f \( -name "*.html" -o -name "*.js" \) -exec sed -i \
      -e "s|__NEXT_PUBLIC_EMAIL_API_URL__|https://test.invalid|g" \
      -e "s|__NEXT_PUBLIC_TURNSTILE_SITE_KEY__|1x00000000000000000000BB|g" \
      -e "s|__NEXT_PUBLIC_GOOGLE_MAPS_KEY__|test-maps-key|g" \
      -e "s|https://site-url-placeholder.invalid|https://test.invalid|g" \
      {} +
    npx playwright test --grep "Visual" --update-snapshots
  '

echo "Done. Review and commit the updated *-linux.png files under tests/visual.spec.ts-snapshots/."
