import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
const root = fileURLToPath(new URL("../data/", import.meta.url));
const files = readdirSync(root).filter(name => name.endsWith(".json"));
const ids = new Map(), datasets = new Map();
let errors = 0;
for (const file of files) {
  const data = JSON.parse(readFileSync(join(root, file), "utf8"));
  if (data.schema_version !== "1.0.0" || !Array.isArray(data.records)) {
    console.error(`Invalid envelope: ${file}`); errors++; continue;
  }
  datasets.set(file.replace(".json", ""), data.records);
  for (const record of data.records) {
    if (!record.id || ids.has(record.id)) {
      console.error(`Missing or duplicate ID in ${file}: ${record.id}`); errors++;
    } else ids.set(record.id, file);
  }
}
for (const [name, records] of datasets) for (const record of records) {
  for (const sourceId of record.source_ids ?? []) if (!datasets.get("sources")?.some(s => s.id === sourceId)) {
    console.error(`Unknown source ${sourceId} in ${name}`); errors++;
  }
  if (name === "relations") for (const ref of [record.from, record.to]) {
    const targetFile = ({person:"people",group:"groups",label:"labels",work:"works",track:"tracks",event:"events",place:"places"})[ref?.type];
    if (!targetFile || !datasets.get(targetFile)?.some(e => e.id === ref.id)) {
      console.error(`Unresolved relation target ${ref?.id}`); errors++;
    }
  }
}
if (errors) process.exit(1);
console.log(`Validated ${files.length} datasets and ${ids.size} unique records.`);