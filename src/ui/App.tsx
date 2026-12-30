import { useEffect, useMemo, useState } from "react";
import type { Catalog, Entity, EntityType, Relation } from "../domain";

type Tab = "all" | EntityType | "relations";
const kinds: { id: Tab; label: string }[] = [
  { id: "all", label: "すべて" }, { id: "person", label: "人物" },
  { id: "group", label: "グループ" }, { id: "label", label: "レーベル" },
  { id: "work", label: "作品" }, { id: "track", label: "楽曲" },
  { id: "event", label: "イベント" }, { id: "place", label: "場所" },
  { id: "relations", label: "関係" }
];
const empty: Catalog = Object.fromEntries(
  ["people","groups","labels","works","tracks","events","places","relations","sources"]
    .map((key) => [key, { schema_version: "1.0.0", updated_at: "", records: [] }])
) as Catalog;
const entityTypes: EntityType[] = ["person","group","label","work","track","event","place"];

export default function App() {
  const [catalog, setCatalog] = useState<Catalog>(empty);
  const [tab, setTab] = useState<Tab>("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Entity | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    fetch("/api/catalog").then(r => { if (!r.ok) throw new Error("API request failed"); return r.json(); })
      .then(data => setCatalog(data as Catalog))
      .catch(() => setError("データを読み込めません。APIまたは開発サーバーを確認してください。"))
      .finally(() => setLoading(false));
  }, []);
  const entities = useMemo(() => entityTypes.flatMap(type => {
    const key = ({person:"people",group:"groups",label:"labels",work:"works",track:"tracks",event:"events",place:"places"} as const)[type];
    return catalog[key].records as Entity[];
  }), [catalog]);
  const visible = entities.filter(item => (tab === "all" || tab === "relations" || item.type === tab)
    && [item.name, item.id, item.description ?? "", ...item.aliases].join(" ").toLowerCase().includes(query.toLowerCase()));
  const relationCount = catalog.relations.records.length;
  const counts = entityTypes.map(type => ({ type, count: entities.filter(e => e.type === type).length }));
  const related = selected ? (catalog.relations.records as Relation[]).filter(r =>
    (r.from.id === selected.id || r.to.id === selected.id)) : [];
  const resolveName = (id: string) => entities.find(e => e.id === id)?.name ?? id;
  return <div className="shell">
    <header className="topbar"><a className="brand" href="#"><span className="brand-mark">i.</span><span>indie-people<small>SCENE GRAPH / OPEN MUSIC ARCHIVE</small></span></a><span className="status"><i /> READ ONLY</span></header>
    <main>
      <section className="hero"><div className="eyebrow">MUSIC IS A NETWORK</div><h1>音源から人へ。<br/><em>人からシーンへ。</em></h1><p>誰が、誰と、どこで、何をつくったのか。<br/>インディーズ音楽のつながりを、出典とともに探索する。</p></section>
      <section className="metrics">
        <div><strong>{entities.length}</strong><span>登録エンティティ</span></div>
        <div><strong>{relationCount}</strong><span>関係データ</span></div>
        <div><strong>{catalog.sources.records.length}</strong><span>出典</span></div>
        <div><strong>0</strong><span>未確認の自動統合</span></div>
      </section>
      <section className="explorer">
        <div className="section-head"><div><div className="eyebrow">EXPLORE THE SCENE</div><h2>データを探索する</h2></div><span className="record-count">{visible.length} RECORDS</span></div>
        <div className="toolbar"><div className="search"><span>⌕</span><input value={query} onChange={e => setQuery(e.target.value)} placeholder="名前・別名・IDで検索" /></div><div className="tabs">{kinds.map(k => <button key={k.id} className={tab===k.id?"active":""} onClick={() => setTab(k.id)}>{k.label}</button>)}</div></div>
        {loading ? <div className="empty">データを読み込み中…</div> : error ? <div className="empty error">{error}</div> : tab === "relations" ? <div className="relation-list">{(catalog.relations.records as Relation[]).map(r => <article className="relation-row" key={r.id}><span>{r.type}</span><b>{resolveName(r.from.id)}</b><i>→</i><b>{resolveName(r.to.id)}</b><small>{r.review_status}</small></article>)}</div> : visible.length ? <div className="entity-grid">{visible.map(item => <button className="entity-card" key={item.id} onClick={() => setSelected(item)}><span className="entity-type">{item.type}</span><strong>{item.name}</strong><small>{item.aliases.join(" / ") || item.id}</small><span className="card-arrow">↗</span></button>)}</div> : <div className="empty"><span>◌</span><strong>まだデータがありません</strong><p>この領域は、出典を確認したデータから育てていきます。</p></div>}
      </section>
      <section className="type-overview"><div className="eyebrow">THE DATA MODEL</div><h2>ひとつの音楽シーンを、複数の視点から。</h2><div className="type-grid">{counts.map(c => <div key={c.type}><span>{c.type}</span><strong>{c.count.toString().padStart(2,"0")}</strong></div>)}</div></section>
    </main>
    <footer><span>indie-people / OPEN DATA, HUMAN REVIEW</span><span>Evidence before influence.</span></footer>
    {selected && <div className="overlay" onClick={() => setSelected(null)}><aside className="detail" onClick={e => e.stopPropagation()}><button className="close" onClick={() => setSelected(null)}>×</button><div className="eyebrow">{selected.type.toUpperCase()} / ENTITY DETAIL</div><h2>{selected.name}</h2><p className="detail-id">{selected.id}</p>{selected.description && <p>{selected.description}</p>}{selected.aliases.length>0 && <div className="detail-block"><b>ALIASES</b><p>{selected.aliases.join(" · ")}</p></div>}<div className="detail-block"><b>RELATIONS ({related.length})</b>{related.length ? related.map(r => <p key={r.id}>{r.type}: {resolveName(r.from.id)} → {resolveName(r.to.id)}</p>) : <p>確認済みの関係はまだありません。</p>}</div><div className="detail-block"><b>SOURCES</b>{selected.source_ids.length ? selected.source_ids.map(id => <p key={id}>{(catalog.sources.records as Catalog["sources"]["records"]).find(s=>s.id===id)?.title ?? id}</p>) : <p>出典未登録</p>}</div></aside></div>}
  </div>;
}