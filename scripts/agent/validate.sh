#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/../.."

required_files=(
  "README.md"
  "AGENTS.md"
  ".agentic/chassis.json"
  "package.json"
  "pnpm-workspace.yaml"
  "pnpm-lock.yaml"
  "tsconfig.base.json"
  "docker-compose.yml"
  ".env.example"
  "docs/architecture/repo-truth.md"
  "docs/architecture/current-state-handoff.md"
  "docs/architecture/target-architecture-v0.5.md"
  "docs/delivery/repo-command-discovery.md"
  "docs/delivery/definition-of-done.md"
  "docs/delivery/program-map.md"
  "docs/delivery/craig-task-list.md"
  "DESIGN.md"
  "docs/security/boundaries.md"
  "docs/security/secrets.md"
  "apps/console/src/app/page.tsx"
  "apps/api/src/server.ts"
  "apps/workers/src/smoke-mission.ts"
  "packages/core/src/index.ts"
  "packages/nats/src/event-envelope.ts"
  "decks/teams/research-pod.card.md"
  "mem-palace/index.md"
)

echo "== repo files =="
for file in "${required_files[@]}"; do
  test -f "$file"
  echo "ok $file"
done

echo "== architecture anchors =="
grep -q "Syndicate Chassis" docs/architecture/target-architecture-v0.5.md
grep -q "OpenClaw" docs/architecture/target-architecture-v0.5.md
grep -q "NATS" docs/architecture/target-architecture-v0.5.md
grep -q "Codex Broker" docs/architecture/target-architecture-v0.5.md
grep -q "Letta" docs/architecture/target-architecture-v0.5.md
echo "ok target architecture anchors"

echo "== downloaded metadata =="
if find . \( -path './.git' -o -path './node_modules' -o -path './data' -o -path './apps/console/.next' \) -prune -o -name '*:Zone.Identifier' -print -quit | grep -q .; then
  echo "Found Windows Zone.Identifier metadata files. Remove them before handoff." >&2
  exit 1
fi
echo "ok no Zone.Identifier files"

echo "== package commands =="
if [ -f package.json ]; then
  node -e "const p=require('./package.json'); for (const s of ['validate','typecheck','test','build','smoke:mission']) if (!p.scripts?.[s]) throw new Error('missing script '+s)"
  echo "ok package.json has required scripts"
else
  echo "package.json is required for this scaffold." >&2
  exit 1
fi

echo "== docker compose =="
docker compose config >/dev/null
echo "ok docker compose config"

echo "== workspace validation =="
pnpm typecheck
pnpm test
pnpm smoke:mission
pnpm build

echo "== whitespace =="
git diff --check
echo "ok git diff --check"

echo "Validation passed."
