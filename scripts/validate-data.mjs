import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import Ajv from "ajv";
import addFormats from "ajv-formats";

const root = fileURLToPath(new URL("../data/", import.meta.url));
const schemaRoot = fileURLToPath(new URL("../schemas/", import.meta.url));
const ajv = new Ajv({ allErrors: true, strict: false });
addFormats(ajv);
const readJson = path => JSON.parse(readFileSync(path, "utf8"));
ajv.addSchema(readJson(join(schemaRoot, "entity.schema.json")));
const schemas = Object.fromEntries(["person","group","label","work","track","event","place","relation","source"].map(type => [type, ajv.compile(readJson(join(schemaRoot, type+".schema.json")))]));
const files = readdirSync(root).filter(name => name.endsWith(".json"));
const datasets = new Map(), ids = new Map();
let errors = 0;
const fail = message => { console.error(message); errors++; };
for (const file of files) {
  const data = readJson(join(root, file));
  if (data.schema_version !== "1.0.0" || !/^\d{4}-\d{2}-\d{2}$/.test(data.updated_at) || !Array.isArray(data.records)) {
    fail(`Invalid dataset envelope: ${file}`); continue;
  }
  const name = file.replace(".json", "");
  datasets.set(name, data.records);
  for (const record of data.records) {
    const schemaKey = name === "sources" ? "source" : name === "relations" ? "relation" : record.type;
    const validate = schemas[schemaKey];
    if (!validate || !validate(record)) fail(`Schema error in ${file}: ${ajv.errorsText(validate?.errors)}`);
    if (!record.id || ids.has(record.id)) fail(`Missing or duplicate ID in ${file}: ${record.id}`);
    else ids.set(record.id, name);
  }
}
for (const [name, records] of datasets) for (const record of records) {
  for (const sourceId of record.source_ids ?? []) if (!datasets.get("sources")?.some(s => s.id === sourceId)) fail(`Unknown source ${sourceId} in ${name}`);
  if (name === "relations") for (const ref of [record.from, record.to]) {
    const target = ({person:"people",group:"groups",label:"labels",work:"works",track:"tracks",event:"events",place:"places"})[ref?.type];
    if (!target || !datasets.get(target)?.some(e => e.id === ref.id)) fail(`Unresolved relation target ${ref?.id}`);
  }
}
if (errors) process.exit(1);
console.log(`Validated schemas, ${files.length} datasets and ${ids.size} unique records.`);