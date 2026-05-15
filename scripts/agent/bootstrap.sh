#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/../.."

if [ ! -f package.json ]; then
  echo "No package.json found; nothing to bootstrap yet. This repo is still architecture-first."
  exit 0
fi

if [ -f package-lock.json ]; then
  npm ci
else
  npm install
fi

if node -e "const p=require('./package.json'); process.exit(p.scripts && p.scripts['setup:browsers'] ? 0 : 1)" >/dev/null 2>&1; then
  npm run setup:browsers
fi
