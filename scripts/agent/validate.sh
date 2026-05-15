#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/../.."

required_files=(
  "README.md"
  "AGENTS.md"
  ".agentic/chassis.json"
  "docs/architecture/repo-truth.md"
  "docs/architecture/current-state-handoff.md"
  "docs/architecture/target-architecture-v0.5.md"
  "docs/delivery/repo-command-discovery.md"
  "docs/delivery/definition-of-done.md"
  "docs/delivery/program-map.md"
  "DESIGN.md"
  "docs/security/boundaries.md"
  "docs/security/secrets.md"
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
if find . -name '*:Zone.Identifier' -print -quit | grep -q .; then
  echo "Found Windows Zone.Identifier metadata files. Remove them before handoff." >&2
  exit 1
fi
echo "ok no Zone.Identifier files"

echo "== package commands =="
if [ -f package.json ]; then
  node -e "const p=require('./package.json'); if (!p.scripts || !p.scripts.validate) process.exit(1)"
  echo "ok package.json has a validate script"
else
  echo "ok no package.json yet; app validation is not configured"
fi

echo "Validation passed."
