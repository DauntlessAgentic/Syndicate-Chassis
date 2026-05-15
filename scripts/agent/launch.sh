#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/../.."

if [ ! -f package.json ]; then
  echo "No package.json found; no app launch command is configured yet. This repo does not have the Next.js console scaffold yet." >&2
  exit 1
fi

if node -e "const p=require('./package.json'); process.exit(p.scripts && p.scripts.dev ? 0 : 1)" >/dev/null 2>&1; then
  exec pnpm run dev -- "$@"
fi

echo "package.json has no root dev script. Use pnpm dev:api and pnpm dev:console in separate terminals." >&2
exit 1
