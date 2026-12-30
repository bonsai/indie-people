# Roadmap

## Phase 0 — Foundation and contracts
- [x] Define project thesis and repository boundaries.
- [x] Define initial architecture and entity/relation model.
- [x] Define versioned JSON envelope and stable prefixed IDs.
- [x] Add entity-specific JSON Schemas for Person / Group / Label / Work / Track / Event / Place, plus Relation and Source.
- [x] Add sample fixture and validation for schema shape, duplicate IDs, source references, and relation targets.
- [ ] Expand validation for partial dates, provider-scoped external IDs, and all relation vocabulary rules.

## Phase 1 — Read-only data explorer
- [x] Initialize Hono + Vite + React + TypeScript project.
- [x] Load canonical JSON through typed API endpoints.
- [x] Implement people / groups / labels / works / tracks / events / places listing and detail drawer.
- [x] Implement search across names, aliases, descriptions, and IDs.
- [x] Implement relation listing and source display.
- [ ] Add graph visualization, advanced filters, and empty-state fixtures for all entity types.
- [ ] Run CI and verify local/Preview behavior.
- [ ] Deploy a Preview build (no production deployment).

## Phase 2 — Research and candidate workflow
- [x] Define D1 candidate schema and local migration file (not applied remotely).
- [x] Define evidence/source separation and append-only review decision model.
- [x] Document Cloudflare Access authentication and authorization boundary.
- [ ] Implement authenticated candidate APIs after Access configuration is approved.
- [ ] Add duplicate-resolution and review queue UI.
- [ ] Add bounded on-demand research with explicit cost and request limits.
- [x] Keep candidates separate from canonical JSON until human approval.

## Phase 3 — Scene and listening views
- [ ] Add events and places dedicated views.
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
