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

Package files now exist. Add the dependency audit command after deciding whether pnpm audit noise is acceptable for this early scaffold.
