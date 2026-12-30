# Data model

## 1. Entity inventory

| Entity | Meaning | Important fields |
|---|---|---|
| Person | 個人 | canonical_name, aliases, roles, bio, active_period |
| Group | バンド・ユニット・コレクティブ | name, aliases, group_type, active_period |
| Label | レーベル・自主制作主体 | name, aliases, label_type, active_period |
| Work | アルバム・EP・シングル等の作品 | title, work_type, release_date, label_ids |
| Track | 収録曲・単独リリース曲 | title, duration, track_number, work_id |
| Event | ライブ・フェス・ツアー等 | name, event_type, date, place_id |
| Place | ライブハウス・スタジオ等 | name, place_type, address, geo |
| Source | 出典 | url, title, publisher, published_at, accessed_at, source_type |
| Relation | エンティティ間の関係 | from, to, type, period, evidence, status |

## 2. Stable IDs

Use readable, immutable IDs with entity prefixes. Suggested forms:
- person: per_<stable-token>
- group: grp_<stable-token>
- label: lbl_<stable-token>
- work: wrk_<stable-token>
- track: trk_<stable-token>
- event: evt_<stable-token>
- place: plc_<stable-token>
- source: src_<stable-token>
- relation: rel_<stable-token>

IDs must not be derived from mutable display names. Renames and alias corrections do not change IDs.

## 3. Person and alias handling

A person may have multiple stage names, romanizations, former names, nicknames, and credit spellings. Store aliases as structured records:
- name
- language/script
- alias_type: stage_name / former_name / romanization / nickname / credit_variant / unknown
- valid_from / valid_to where known
- source_ids

Do not merge two people solely because their names match. Identity resolution is a review decision supported by evidence.

## 4. Group membership and credits

Represent memberships and credits as relations, not as a single current-members array.

Examples of relation types:
- member_of
- founded
- performed_with
- featured_on
- composed
- wrote_lyrics
- arranged
- produced
- recorded
- mixed
- mastered
- photographed
- designed_artwork
- released_by
- distributed_by
- booked
- organized
- hosted
- collaborated_with
- influenced_by

A credit should distinguish role, credited name, resolved entity (if known), work or track scope, and source. A track credit and a whole-album credit are not interchangeable.

## 5. Work, edition, and track distinction

A Work is the creative/release-level record. Physical and digital editions may differ by format, catalog number, territory, release date, and track list. The first version can keep edition fields on Work, but the schema should allow a separate Edition entity later without changing work identity.

Track records should identify the recording/version where evidence permits. Same title does not mean same recording. Remixes, live versions, demos, re-recordings, and alternate takes should be distinguishable.

## 6. Relation shape

Recommended relation record:

{
  "id": "rel_example",
  "from": { "type": "person", "id": "per_example" },
  "to": { "type": "group", "id": "grp_example" },
  "type": "member_of",
  "role": "guitar",
  "valid_from": "1998",
  "valid_to": "2002",
  "work_id": null,
  "event_id": null,
  "source_ids": ["src_example"],
  "evidence_status": "documented",
  "confidence": "high",
  "review_status": "approved"
}

The example is illustrative, not a real-world claim. Null and unknown dates are allowed; do not invent precision.

## 7. Evidence and review states

Keep evidence status separate from workflow status.

Evidence status: documented / corroborated / reported / inferred / disputed / unknown.

Review status: candidate / needs_review / approved / rejected / superseded.

Confidence may be high / medium / low with a short rationale. Confidence is not a substitute for a source.

## 8. External identifiers

Store provider IDs as namespaced records, not as unqualified strings:
- provider: spotify / musicbrainz / discogs / bandcamp / youtube / official_site / other
- value
- entity_type
- url
- source_id
- checked_at

External links are pointers, not proof of every associated fact. Respect API terms and platform restrictions.

## 9. JSON organization

Initial canonical files:
- data/people.json
- data/groups.json
- data/labels.json
- data/works.json
- data/tracks.json
- data/events.json
- data/places.json
- data/relations.json
- data/sources.json

Use a versioned top-level envelope when practical: schema_version, updated_at, records. Avoid duplicating large nested objects; use IDs and resolve joins in the application.

## 10. Validation rules

- IDs are unique within the global entity namespace.
- Every referenced entity and source must exist or be explicitly marked unresolved.
- Every approved relation has at least one supporting source, except explicitly documented first-party user-submitted records with provenance.
- Dates use ISO 8601 where precision is known; partial dates remain partial strings rather than fabricated full dates.
- External identifiers are unique per provider and entity scope where the provider guarantees uniqueness.
- Alias collisions are allowed and must not trigger automatic merges.
- Deleted or merged records should be tombstoned/redirected so inbound references remain resolvable.
