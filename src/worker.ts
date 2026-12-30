import { Hono } from "hono";
import people from "../data/people.json";
import groups from "../data/groups.json";
import labels from "../data/labels.json";
import works from "../data/works.json";
import tracks from "../data/tracks.json";
import events from "../data/events.json";
import places from "../data/places.json";
import relations from "../data/relations.json";
import sources from "../data/sources.json";

type Bindings = { ASSETS: Fetcher };
const app = new Hono<{ Bindings: Bindings }>();

const catalog = { people, groups, labels, works, tracks, events, places, relations, sources };
app.get("/api/health", (c) => c.json({ ok: true, app: "indie-people", mode: "read-only" }));
app.get("/api/catalog", (c) => c.json(catalog));
app.get("/api/:kind", (c) => {
  const kind = c.req.param("kind") as keyof typeof catalog;
  if (!(kind in catalog)) return c.json({ error: "not_found" }, 404);
  return c.json(catalog[kind]);
});
app.get("*", (c) => c.env.ASSETS.fetch(c.req.raw));

export default app;