-- D1 candidate staging schema. Not applied to any remote database.
PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS sources (
  id TEXT PRIMARY KEY, url TEXT, title TEXT NOT NULL, publisher TEXT,
  source_type TEXT NOT NULL, published_at TEXT, accessed_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS candidate_entities (
  id TEXT PRIMARY KEY,
  entity_type TEXT NOT NULL CHECK (entity_type IN ('person','group','label','work','track','event','place')),
  proposed_name TEXT NOT NULL, payload_json TEXT NOT NULL CHECK (json_valid(payload_json)),
  status TEXT NOT NULL DEFAULT 'candidate' CHECK (status IN ('candidate','needs_review','approved','rejected','superseded')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS candidate_relations (
  id TEXT PRIMARY KEY, from_type TEXT NOT NULL, from_id TEXT NOT NULL,
  to_type TEXT NOT NULL, to_id TEXT NOT NULL, relation_type TEXT NOT NULL,
  payload_json TEXT NOT NULL CHECK (json_valid(payload_json)),
  status TEXT NOT NULL DEFAULT 'candidate' CHECK (status IN ('candidate','needs_review','approved','rejected','superseded')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS evidence (
  id TEXT PRIMARY KEY, source_id TEXT NOT NULL REFERENCES sources(id),
  subject_type TEXT NOT NULL CHECK (subject_type IN ('entity','relation')), subject_id TEXT NOT NULL,
  excerpt TEXT, locator TEXT,
  evidence_status TEXT NOT NULL DEFAULT 'reported'
    CHECK (evidence_status IN ('documented','corroborated','reported','inferred','disputed','unknown')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS review_decisions (
  id TEXT PRIMARY KEY, subject_type TEXT NOT NULL CHECK (subject_type IN ('entity','relation')),
  subject_id TEXT NOT NULL,
  decision TEXT NOT NULL CHECK (decision IN ('approved','rejected','superseded','needs_review')),
  reviewer TEXT NOT NULL, rationale TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_candidate_entities_status ON candidate_entities(status, updated_at);
CREATE INDEX IF NOT EXISTS idx_candidate_relations_status ON candidate_relations(status, created_at);
CREATE INDEX IF NOT EXISTS idx_evidence_subject ON evidence(subject_type, subject_id);
CREATE INDEX IF NOT EXISTS idx_evidence_source ON evidence(source_id);