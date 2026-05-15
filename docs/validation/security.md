# Security Validation

## Default Checks

- Search for committed secrets before handoff.
- Run dependency audit when a package manager exists.
- Confirm public/private data boundaries still hold.
- Confirm auth-sensitive changes have a targeted test or manual proof.

## Current Commands

```bash
scripts/agent/validate.sh
```

There is no dependency audit yet because the repo has no `package.json`.

When package files exist, add the real audit command here and wire it into validation if it is stable.
