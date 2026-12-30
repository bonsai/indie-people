export type EntityType = "person" | "group" | "label" | "work" | "track" | "event" | "place";
export type ReviewStatus = "candidate" | "needs_review" | "approved" | "rejected" | "superseded";
export interface EntityRef { type: EntityType; id: string }
export interface Source {
  id: string; title: string; url?: string; publisher?: string;
  source_type: string; published_at?: string; accessed_at: string;
}
export interface Entity {
  id: string; type: EntityType; name: string; aliases: string[];
  description?: string; active_period?: string; source_ids: string[];
}
export interface Relation {
  id: string; from: EntityRef; to: EntityRef; type: string;
  role?: string; valid_from?: string; valid_to?: string;
  source_ids: string[]; evidence_status: string; review_status: ReviewStatus;
}
export interface Dataset<T> { schema_version: string; updated_at: string; records: T[] }
export interface Catalog {
  people: Dataset<Entity>; groups: Dataset<Entity>; labels: Dataset<Entity>;
  works: Dataset<Entity>; tracks: Dataset<Entity>; events: Dataset<Entity>;
  places: Dataset<Entity>; relations: Dataset<Relation>; sources: Dataset<Source>;
}