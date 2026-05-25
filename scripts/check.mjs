import { readFile } from "node:fs/promises";
import {
  baseSchema,
  createPlannerWorkbook,
  csvSpecs,
  toCsv
} from "../src/campaign-planner.mjs";

const root = new URL("../", import.meta.url);
const requiredFiles = [
  "package.json",
  "README.md",
  "PRIVACY.md",
  "config/template-metadata.json",
  "examples/base-schema.json",
  "examples/sample-campaign-plan.json",
  "examples/clients.csv",
  "examples/campaigns.csv",
  "examples/landing-pages.csv",
  "examples/url-planner.csv",
  "examples/qa-checklist.csv",
  "src/campaign-planner.mjs",
  "bin/adpages-airtable-campaign-planner.mjs",
  "scripts/check.mjs",
  "scripts/smoke.mjs"
];
const localSourceFiles = [
  "src/campaign-planner.mjs",
  "bin/adpages-airtable-campaign-planner.mjs",
  "scripts/check.mjs",
  "scripts/smoke.mjs"
];
const networkPattern = new RegExp([
  "f" + "etch\\s*\\(",
  "XML" + "HttpRequest",
  "send" + "Beacon",
  "Web" + "Socket",
  "Event" + "Source",
  "node:" + "https",
  "node:" + "http",
  "api\\." + "airtable\\.com"
].join("|"), "i");
const secretPattern = new RegExp([
  "AIRTABLE_" + "API_KEY",
  "AIRTABLE_" + "TOKEN",
  "AIRTABLE_" + "PAT",
  "pat[a-zA-Z0-9]{12,}"
].join("|"), "i");

async function main() {
  for (const file of requiredFiles) {
    const content = await readText(file);
    assert(content.trim().length > 0, `${file} must not be empty`);
  }

  const packageJson = JSON.parse(await readText("package.json"));
  assert(packageJson.type === "module", "package.json must use type=module");
  assert(packageJson.private === true, "package.json must stay private until publishing path is final");
  assert(packageJson.scripts?.check, "package.json must define a check script");
  assert(packageJson.scripts?.smoke, "package.json must define a smoke script");
  assert(!packageJson.dependencies, "scaffold should not add runtime dependencies");

  const metadata = JSON.parse(await readText("config/template-metadata.json"));
  assert(metadata.localOnly === true, "template metadata must mark localOnly=true");
  assert(metadata.requiresAirtableApi === false, "template metadata must avoid Airtable API requirements");
  assert(metadata.requiresSecrets === false, "template metadata must avoid secret requirements");
  assert(Array.isArray(metadata.importOrder) && metadata.importOrder.length === csvSpecs.length, "metadata importOrder must list every CSV");

  const schema = JSON.parse(await readText("examples/base-schema.json"));
  assert(schema.name === baseSchema.name, "example schema must match source schema name");
  assert(schema.tables.length === baseSchema.tables.length, "example schema must include every source table");
  assert(schema.importOrder.join("|") === baseSchema.importOrder.join("|"), "example schema import order must match source schema");
  for (const spec of csvSpecs) {
    assert(schema.importOrder.includes(spec.filename), `schema import order must include ${spec.filename}`);
    assert(schema.tables.some((table) => table.name === spec.tableName), `schema must include ${spec.tableName}`);
  }

  const plan = JSON.parse(await readText("examples/sample-campaign-plan.json"));
  const workbook = createPlannerWorkbook(plan);
  assert(workbook.urlPlanner.length === 3, "sample plan should create three URL planner rows");
  assert(workbook.qaChecklist.length === 12, "sample plan should create twelve QA rows");

  for (const spec of csvSpecs) {
    const expectedCsv = await readText(`examples/${spec.filename}`);
    const actualCsv = toCsv(spec.headers, workbook[spec.key]);
    assert(actualCsv === expectedCsv, `${spec.filename} must match generated sample output`);
  }

  for (const file of localSourceFiles) {
    const content = await readText(file);
    assert(!networkPattern.test(content), `${file} must not make network calls`);
    assert(!secretPattern.test(content), `${file} must not contain Airtable secrets`);
  }

  const readme = await readText("README.md");
  assert(readme.includes("Publish Blockers"), "README must list publish blockers");
  assert(readme.includes("does not call the Airtable API"), "README must disclose local-only Airtable behavior");

  const privacy = await readText("PRIVACY.md");
  assert(privacy.includes("does not make network calls"), "PRIVACY must disclose network behavior");
  assert(privacy.includes("does not require Airtable API keys"), "PRIVACY must disclose secret handling");

  console.log("airtable campaign planner check ok");
}

async function readText(file) {
  return readFile(new URL(file, root), "utf8");
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
