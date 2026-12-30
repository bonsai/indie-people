# Architecture

## 1. Purpose

indie-people は、インディーズ音楽の人物・作品・活動場所・イベント・組織の関係を、時間と出典を伴って探索できるデータ基盤である。

中心となる問い:
- この作品には誰が、どの役割で参加したか
- メンバーはいつ、どのグループに在籍したか
- あるライブやレーベルを起点に、どの人物・作品がつながるか
- 地域や時代ごとに、どのようなシーンが形成されたか
- 名義変更・バンド移籍・ソロ活動を通じた人物の活動変化

## 2. Domain boundaries

「インディーズ」は音楽ジャンルとして固定しない。独立性は活動主体・作品・時期・流通経路ごとに異なるため、必要に応じて次の属性で記述する。
- production_model: self_produced / independent_label / major_label / commissioned / unknown
- funding_model: self_funded / grant / crowdfunding / label_funded / unknown
- distribution_model: direct / independent_distribution / major_distribution / digital_platform / unknown

初期段階では任意項目とし、根拠のない分類を強制しない。

## 3. System architecture

### Canonical layer

GitHub repository data files are the reviewed source of truth.
- data/people.json
- data/groups.json
- data/labels.json
- data/works.json
- data/tracks.json
- data/events.json
- data/places.json
- data/relations.json
- data/sources.json

Canonical data is changed through reviewed commits or pull requests. Research agents must never write directly to canonical files without human review.

### Candidate and workflow layer

Cloudflare D1 stores candidate records, evidence and source references, review status and decisions, deduplication candidates, and bounded research job state.

D1 is a staging/workbench, not a second canonical database. Approval produces a proposed GitHub change; it does not silently mutate canonical JSON.

### Application layer

Initial target: Hono API, Vite + React + TypeScript SPA, PWA capability where useful, Cloudflare Workers deployment.

Build the read and browse experience first. Add candidate review and research workflows after data contracts and authentication boundaries are established.

## 4. Application surfaces

Keep the data foundation independent from views. Candidate views:
1. People network: people, aliases, groups, labels, works, and typed relations.
2. Discography: works, editions, tracks, credits, release chronology.
3. Scene map: places, events, local scenes, and time filters.
4. Radio / listening: links to playable tracks and curated playlists.
5. Research desk: sources, candidate facts, duplicate resolution, review queue.

These are views over shared IDs and APIs, not separate databases. Radio and map may be separate applications in the future and must not depend on each other's UI implementation.

## 5. Identity and relationships

- Every entity has a stable internal ID.
- Display names and aliases are not IDs.
- External IDs are namespaced by provider.
- Relations are typed, directional where appropriate, and may have validity dates.
- A relation can be disputed, probable, confirmed, or rejected.
- Influence claims require explicit evidence and must not be inferred from mere co-occurrence.
- Membership, participation, credit, collaboration, and influence are distinct relation types.

## 6. Evidence and provenance

Each source records URL or stable locator, publisher/creator, access date, publication date when known, source type, and notes.

Each claim or relation should retain source IDs, quoted or summarized evidence excerpt where permitted, evidence status, confidence rationale, and reviewer status.

Prefer primary sources: physical release credits, official artist/label pages, event flyers, interviews, archived official pages. Streaming metadata and crowd-edited databases are useful discovery leads, not automatically authoritative proof.

## 7. Integration with minyo-people

The repositories remain independently deployable and independently reviewable.

Do not assume that the same person ID can be shared across repositories. Use explicit cross-project references with namespace and source project, for example minyo-people:person:<id>. A future shared identity registry can be considered only after real duplicate cases appear.

Cross-project links must not create a runtime dependency. Either application should remain usable when the other is unavailable.

## 8. Security and operations

- No secrets or provider tokens in browser bundles, Git, logs, or public JSON.
- Candidate write/research APIs require an authentication boundary before use.
- No HTTP route that executes DDL.
- Separate Local, Preview, and Production.
- Production database migrations and deployment require explicit approval.
- Workers Free is the deployment constraint; avoid unbounded crawls, background loops, and uncontrolled retries.
- External model API costs are separate from Cloudflare plan limits and require explicit budgets, quotas, and per-job caps.

## 9. Non-goals for the first release

- Full music streaming or hosting copyrighted audio.
- Automatically deciding that one person is another person.
- Automatically asserting musical influence from similarity or co-appearance.
- Scraping websites without checking terms, rights, and rate limits.
- Building a social network or user-generated public profile system before moderation and abuse controls exist.
- A monolithic dependency between indie-people and minyo-people.
