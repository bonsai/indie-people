# Candidate workflow security boundary

## Current implementation boundary
The first application release is read-only. It exposes only the public canonical catalog through GET endpoints. No candidate write endpoint, DDL endpoint, research trigger, or D1 binding is enabled.

## Candidate workflow design
The D1 migration in migrations/0001_candidate_workflow.sql is a local schema artifact only. It has not been applied to remote D1.

Before enabling candidate APIs:
- Require Cloudflare Access (or an equivalent verified identity layer) at the Worker boundary.
- Validate the Access JWT signature, issuer, audience, expiry, and subject server-side; never trust identity headers supplied directly by the browser.
- Authorize write operations by an explicit allowlist/group.
- Enforce JSON content type, request body byte limit, per-user rate limit, idempotency key, and bounded pagination.
- Store source and evidence separately from candidate entities and relations.
- Record reviewer identity, decision, timestamp, and rationale in an append-only review log.
- Never allow candidate status alone to update canonical JSON.
- Approval creates a proposed GitHub PR; a human reviews and merges it.

## Research jobs
Any future on-demand research job must have a hard timeout, maximum source count, maximum output size, per-user concurrency limit, cooldown, and a budget ceiling for external model/API costs. Cloudflare Workers Free limits and external provider billing are separate controls.

## Operational gate
Production D1 migration, binding changes, secrets, Access policy changes, and production deployment require explicit approval. Preview/local testing is permitted without mutating production resources.