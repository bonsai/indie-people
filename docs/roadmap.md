# Roadmap

## Phase 0 — Foundation and contracts

- [x] Define project thesis and repository boundaries.
- [x] Define initial architecture.
- [x] Define entity and relation model.
- [ ] Decide exact JSON envelope and ID generation rules.
- [ ] Add JSON Schema and sample fixtures.
- [ ] Add validation for IDs, references, dates, and relation types.

## Phase 1 — Read-only data explorer

- [ ] Initialize Hono + Vite + React + TypeScript project.
- [ ] Load canonical JSON through a typed data-access layer.
- [ ] Implement people / groups / labels / works detail views.
- [ ] Implement relation explorer and basic network view.
- [ ] Implement search, aliases, filters, and source display.
- [ ] Deploy a Preview build and verify read-only behavior.

## Phase 2 — Research and candidate workflow

- [ ] Define D1 candidate schema and migration files.
- [ ] Add authenticated candidate APIs.
- [ ] Add source capture and evidence records.
- [ ] Add duplicate-resolution and review queue.
- [ ] Add bounded on-demand research with explicit cost and request limits.
- [ ] Keep all candidates separate from canonical JSON until human approval.

## Phase 3 — Scene and listening views

- [ ] Add events and places views.
- [ ] Add timeline and scene-map filters.
- [ ] Add track links and curated playlist references.
- [ ] Explore cross-links with minyo-people using namespaced references.

## Phase 4 — Community and expansion (not committed)

- [ ] Evaluate contribution workflow and moderation needs.
- [ ] Evaluate edition-level discography and richer credit graph.
- [ ] Evaluate cross-project identity registry only if justified by actual data.

## Guardrails

- No production D1 migration or production deployment without explicit approval.
- No automatic candidate-to-canonical promotion.
- No unbounded scraping or background agent loops.
- No assumption that co-appearance proves influence.
- No paid Cloudflare plan upgrade; external model/API spend must have explicit caps.
