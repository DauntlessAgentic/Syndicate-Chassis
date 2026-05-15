# Definition Of Done

Work is not done until the result is understandable, validated, and easy to review.

## Required

- The change matches the stated goal.
- Existing behavior was preserved unless intentionally changed.
- Relevant validation commands were run.
- Any skipped validation is explained.
- Docs match the live repo shape.
- User-facing UI changes include visual proof once UI exists.
- Accessibility-sensitive changes include an accessibility check or a documented blocker once UI exists.
- Security-sensitive changes document secrets, data, tool, and external-write boundaries.

## Handoff

Include:

- what changed
- where it changed
- validation results
- screenshots or walkthrough notes for UI work
- known risks or follow-up items

## Current Pre-App Bar

Until app code exists, a completed change should at least pass:

```bash
scripts/agent/validate.sh
```
