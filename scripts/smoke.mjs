import { mkdtemp, readFile, rm } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import {
  buildCampaignUrl,
  createPlannerWorkbook,
  readPlanFile,
  writePlannerFiles
} from "../src/campaign-planner.mjs";

const root = new URL("../", import.meta.url);
const plan = await readPlanFile(new URL("examples/sample-campaign-plan.json", root));

const workbook = createPlannerWorkbook(plan);
assert(workbook.clients.length === 1, "sample should create one client row");
assert(workbook.campaigns.length === 2, "sample should create two campaign rows");
assert(workbook.landingPages.length === 2, "sample should create two landing page rows");
assert(workbook.urlPlanner.length === 3, "sample should create three URL rows");
assert(workbook.qaChecklist.some((row) => row.Category === "Tracking"), "sample QA should include tracking checks");

const preservedUrl = buildCampaignUrl("https://example.com/page?existing=1", {
  utmSource: "google",
  utmMedium: "cpc",
  utmCampaign: "test-campaign",
  utmTerm: "blocked drain perth",
  utmContent: "rsa-1"
});
assert(preservedUrl.includes("existing=1"), "URL builder should preserve existing query parameters");
assert(preservedUrl.includes("utm_source=google"), "URL builder should set utm_source");
assert(preservedUrl.includes("utm_term=blocked+drain+perth"), "URL builder should encode UTM terms");

const outputDir = await mkdtemp(join(tmpdir(), "adpages-airtable-"));
try {
  const manifest = await writePlannerFiles({ plan, outputDir });
  assert(manifest.tables.length === 5, "manifest should include five tables");
  const urlPlannerCsv = await readFile(join(outputDir, "url-planner.csv"), "utf8");
  assert(urlPlannerCsv.includes("Final URL"), "generated URL planner CSV should include Final URL header");
  assert(urlPlannerCsv.includes("utm_campaign=example-plumbing-co-emergency-plumber-perth"), "generated CSV should include campaign URL");

  const schemaJson = JSON.parse(await readFile(join(outputDir, "base-schema.json"), "utf8"));
  assert(schemaJson.tables.some((table) => table.name === "QA Checklist"), "generated schema should include QA Checklist");
} finally {
  await rm(outputDir, { recursive: true, force: true });
}

console.log("airtable campaign planner smoke ok");

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}
