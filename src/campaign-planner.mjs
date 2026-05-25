import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

export const csvSpecs = Object.freeze([
  {
    key: "clients",
    tableName: "Clients",
    filename: "clients.csv",
    headers: [
      "Client ID",
      "Client Name",
      "Market",
      "Primary Contact",
      "Website",
      "Default Source",
      "Default Medium",
      "Notes"
    ]
  },
  {
    key: "campaigns",
    tableName: "Campaigns",
    filename: "campaigns.csv",
    headers: [
      "Campaign ID",
      "Client ID",
      "Client Name",
      "Campaign Name",
      "Channel",
      "Default Source",
      "Default Medium",
      "UTM Campaign",
      "Start Date",
      "End Date",
      "Owner",
      "Status",
      "Notes"
    ]
  },
  {
    key: "landingPages",
    tableName: "Landing Pages",
    filename: "landing-pages.csv",
    headers: [
      "Page ID",
      "Client ID",
      "Client Name",
      "Page Name",
      "Base URL",
      "Service",
      "Location",
      "Page Type",
      "Primary CTA",
      "QA Priority",
      "Notes"
    ]
  },
  {
    key: "urlPlanner",
    tableName: "URL Planner",
    filename: "url-planner.csv",
    headers: [
      "URL ID",
      "Campaign ID",
      "Page ID",
      "Client Name",
      "Campaign Name",
      "Page Name",
      "Ad Group",
      "Keyword Theme",
      "UTM Source",
      "UTM Medium",
      "UTM Campaign",
      "UTM Term",
      "UTM Content",
      "Final URL",
      "Status",
      "Notes"
    ]
  },
  {
    key: "qaChecklist",
    tableName: "QA Checklist",
    filename: "qa-checklist.csv",
    headers: [
      "QA ID",
      "Page ID",
      "Campaign ID",
      "Client Name",
      "Page Name",
      "Category",
      "Check Item",
      "Expected Result",
      "Status",
      "Owner",
      "Evidence URL",
      "Notes"
    ]
  }
]);

export const baseSchema = {
  name: "AdPages Campaign Planner",
  version: "0.1.0",
  importOrder: csvSpecs.map((spec) => spec.filename),
  tables: [
    {
      name: "Clients",
      primaryField: "Client ID",
      description: "Agency client defaults and ownership context.",
      fields: [
        { name: "Client ID", type: "singleLineText" },
        { name: "Client Name", type: "singleLineText" },
        { name: "Market", type: "singleLineText" },
        { name: "Primary Contact", type: "singleLineText" },
        { name: "Website", type: "url" },
        { name: "Default Source", type: "singleSelect" },
        { name: "Default Medium", type: "singleSelect" },
        { name: "Notes", type: "longText" }
      ]
    },
    {
      name: "Campaigns",
      primaryField: "Campaign ID",
      description: "Paid campaign metadata and default UTM settings.",
      fields: [
        { name: "Campaign ID", type: "singleLineText" },
        { name: "Client ID", type: "singleLineText", suggestedLinkedTable: "Clients" },
        { name: "Client Name", type: "singleLineText" },
        { name: "Campaign Name", type: "singleLineText" },
        { name: "Channel", type: "singleSelect" },
        { name: "Default Source", type: "singleSelect" },
        { name: "Default Medium", type: "singleSelect" },
        { name: "UTM Campaign", type: "singleLineText" },
        { name: "Start Date", type: "date" },
        { name: "End Date", type: "date" },
        { name: "Owner", type: "singleLineText" },
        { name: "Status", type: "singleSelect", options: ["Draft", "Ready for QA", "Live", "Paused", "Archived"] },
        { name: "Notes", type: "longText" }
      ]
    },
    {
      name: "Landing Pages",
      primaryField: "Page ID",
      description: "Local-service landing pages that need tracking and QA before launch.",
      fields: [
        { name: "Page ID", type: "singleLineText" },
        { name: "Client ID", type: "singleLineText", suggestedLinkedTable: "Clients" },
        { name: "Client Name", type: "singleLineText" },
        { name: "Page Name", type: "singleLineText" },
        { name: "Base URL", type: "url" },
        { name: "Service", type: "singleLineText" },
        { name: "Location", type: "singleLineText" },
        { name: "Page Type", type: "singleSelect" },
        { name: "Primary CTA", type: "singleLineText" },
        { name: "QA Priority", type: "singleSelect", options: ["High", "Medium", "Low"] },
        { name: "Notes", type: "longText" }
      ]
    },
    {
      name: "URL Planner",
      primaryField: "URL ID",
      description: "Import-ready final URLs by campaign, page, ad group, term, and creative variant.",
      fields: [
        { name: "URL ID", type: "singleLineText" },
        { name: "Campaign ID", type: "singleLineText", suggestedLinkedTable: "Campaigns" },
        { name: "Page ID", type: "singleLineText", suggestedLinkedTable: "Landing Pages" },
        { name: "Client Name", type: "singleLineText" },
        { name: "Campaign Name", type: "singleLineText" },
        { name: "Page Name", type: "singleLineText" },
        { name: "Ad Group", type: "singleLineText" },
        { name: "Keyword Theme", type: "singleLineText" },
        { name: "UTM Source", type: "singleSelect" },
        { name: "UTM Medium", type: "singleSelect" },
        { name: "UTM Campaign", type: "singleLineText" },
        { name: "UTM Term", type: "singleLineText" },
        { name: "UTM Content", type: "singleLineText" },
        { name: "Final URL", type: "url" },
        { name: "Status", type: "singleSelect", options: ["Draft", "Ready for QA", "Ready to Upload", "Live", "Paused"] },
        { name: "Notes", type: "longText" }
      ]
    },
    {
      name: "QA Checklist",
      primaryField: "QA ID",
      description: "Launch-readiness checks, owner assignments, and evidence links.",
      fields: [
        { name: "QA ID", type: "singleLineText" },
        { name: "Page ID", type: "singleLineText", suggestedLinkedTable: "Landing Pages" },
        { name: "Campaign ID", type: "singleLineText", suggestedLinkedTable: "Campaigns" },
        { name: "Client Name", type: "singleLineText" },
        { name: "Page Name", type: "singleLineText" },
        {
          name: "Category",
          type: "singleSelect",
          options: ["Tracking", "Conversion", "Page Content", "Local Trust", "Technical QA"]
        },
        { name: "Check Item", type: "singleLineText" },
        { name: "Expected Result", type: "longText" },
        {
          name: "Status",
          type: "singleSelect",
          options: ["To check", "Pass", "Needs fix", "Blocked", "Not applicable"]
        },
        { name: "Owner", type: "singleLineText" },
        { name: "Evidence URL", type: "url" },
        { name: "Notes", type: "longText" }
      ]
    }
  ]
};

export const defaultQaCheckTemplates = Object.freeze([
  {
    category: "Tracking",
    item: "UTM parameters preserved",
    expected: "Final URLs include source medium campaign term and content without dropping existing query parameters."
  },
  {
    category: "Tracking",
    item: "Lead form attribution capture",
    expected: "Lead form or handoff captures landing page URL and UTM fields where the stack supports it."
  },
  {
    category: "Conversion",
    item: "Primary CTA visible on mobile",
    expected: "Primary CTA is visible above the fold on a common mobile viewport and remains tappable."
  },
  {
    category: "Page Content",
    item: "Message match",
    expected: "Landing page H1 offer and service context match the campaign theme."
  },
  {
    category: "Local Trust",
    item: "Local proof present",
    expected: "Page includes relevant service area trust cues such as reviews licences suburbs or recent work."
  },
  {
    category: "Technical QA",
    item: "No obvious launch blockers",
    expected: "Page has a valid title meta description canonical status and no visible test copy."
  }
]);

export async function readPlanFile(filePath) {
  return JSON.parse(await readFile(filePath, "utf8"));
}

export function createPlannerWorkbook(plan) {
  assertPlan(plan);

  const clients = normalizeClients(plan);
  const clientsById = indexBy(clients, "id", "clients");
  const campaignsById = indexBy(plan.campaigns, "id", "campaigns");
  const pagesById = indexBy(plan.landingPages, "id", "landingPages");

  const campaignRows = plan.campaigns.map((campaign) => {
    const client = clientsById.get(clean(campaign.clientId));
    return {
      "Campaign ID": clean(campaign.id),
      "Client ID": clean(campaign.clientId),
      "Client Name": clean(client?.name ?? campaign.clientName),
      "Campaign Name": clean(campaign.name),
      "Channel": clean(campaign.channel),
      "Default Source": clean(campaign.source ?? campaign.utmSource ?? client?.defaultSource ?? plan.defaults?.utmSource),
      "Default Medium": clean(campaign.medium ?? campaign.utmMedium ?? client?.defaultMedium ?? plan.defaults?.utmMedium),
      "UTM Campaign": clean(campaign.utmCampaign ?? slugParts([client?.name, campaign.name])),
      "Start Date": clean(campaign.startDate),
      "End Date": clean(campaign.endDate),
      "Owner": clean(campaign.owner),
      "Status": clean(campaign.status ?? "Draft"),
      "Notes": clean(campaign.notes)
    };
  });

  const landingPageRows = plan.landingPages.map((page) => {
    const client = clientsById.get(clean(page.clientId));
    return {
      "Page ID": clean(page.id),
      "Client ID": clean(page.clientId),
      "Client Name": clean(client?.name ?? page.clientName),
      "Page Name": clean(page.name),
      "Base URL": clean(page.baseUrl),
      "Service": clean(page.service),
      "Location": clean(page.location),
      "Page Type": clean(page.pageType),
      "Primary CTA": clean(page.primaryCta),
      "QA Priority": clean(page.qaPriority ?? "Medium"),
      "Notes": clean(page.notes)
    };
  });

  const urlPlannerRows = plan.urlPlans.map((urlPlan, index) => {
    const campaign = campaignsById.get(clean(urlPlan.campaignId));
    const page = pagesById.get(clean(urlPlan.landingPageId));
    assert(campaign, `urlPlans[${index}] references missing campaignId ${urlPlan.campaignId}`);
    assert(page, `urlPlans[${index}] references missing landingPageId ${urlPlan.landingPageId}`);

    const client = clientsById.get(clean(campaign.clientId || page.clientId));
    const utmSource = clean(urlPlan.source ?? urlPlan.utmSource ?? campaign.source ?? campaign.utmSource ?? client?.defaultSource ?? plan.defaults?.utmSource);
    const utmMedium = clean(urlPlan.medium ?? urlPlan.utmMedium ?? campaign.medium ?? campaign.utmMedium ?? client?.defaultMedium ?? plan.defaults?.utmMedium);
    const utmCampaign = clean(urlPlan.utmCampaign ?? campaign.utmCampaign ?? slugParts([client?.name, campaign.name]));
    const utmTerm = clean(urlPlan.term ?? urlPlan.utmTerm ?? urlPlan.keywordTheme);
    const utmContent = clean(urlPlan.contentVariant ?? urlPlan.utmContent ?? slugParts([urlPlan.adGroup, urlPlan.keywordTheme]));

    return {
      "URL ID": clean(urlPlan.id ?? `URL-${String(index + 1).padStart(3, "0")}`),
      "Campaign ID": clean(campaign.id),
      "Page ID": clean(page.id),
      "Client Name": clean(client?.name ?? campaign.clientName ?? page.clientName),
      "Campaign Name": clean(campaign.name),
      "Page Name": clean(page.name),
      "Ad Group": clean(urlPlan.adGroup),
      "Keyword Theme": clean(urlPlan.keywordTheme),
      "UTM Source": utmSource,
      "UTM Medium": utmMedium,
      "UTM Campaign": utmCampaign,
      "UTM Term": utmTerm,
      "UTM Content": utmContent,
      "Final URL": buildCampaignUrl(page.baseUrl, {
        utmSource,
        utmMedium,
        utmCampaign,
        utmTerm,
        utmContent
      }),
      "Status": clean(urlPlan.status ?? "Draft"),
      "Notes": clean(urlPlan.notes)
    };
  });

  const qaChecklistRows = createQaChecklistRows({
    plan,
    clientsById,
    pagesById,
    urlPlans: plan.urlPlans
  });

  return {
    clients: clients.map((client) => ({
      "Client ID": clean(client.id),
      "Client Name": clean(client.name),
      "Market": clean(client.market),
      "Primary Contact": clean(client.primaryContact),
      "Website": clean(client.website),
      "Default Source": clean(client.defaultSource ?? plan.defaults?.utmSource),
      "Default Medium": clean(client.defaultMedium ?? plan.defaults?.utmMedium),
      "Notes": clean(client.notes)
    })),
    campaigns: campaignRows,
    landingPages: landingPageRows,
    urlPlanner: urlPlannerRows,
    qaChecklist: qaChecklistRows
  };
}

export function buildCampaignUrl(baseUrl, values) {
  const url = new URL(clean(baseUrl));
  const params = {
    utm_source: values.utmSource,
    utm_medium: values.utmMedium,
    utm_campaign: values.utmCampaign,
    utm_term: values.utmTerm,
    utm_content: values.utmContent,
    ...(values.additionalParams ?? {})
  };

  for (const [key, value] of Object.entries(params)) {
    const nextValue = clean(value);
    if (nextValue) {
      url.searchParams.set(key, nextValue);
    }
  }

  return url.toString();
}

export function toCsv(headers, rows) {
  const lines = [headers.map(csvEscape).join(",")];
  for (const row of rows) {
    lines.push(headers.map((header) => csvEscape(row[header])).join(","));
  }
  return `${lines.join("\n")}\n`;
}

export async function writePlannerFiles({ plan, outputDir }) {
  assert(outputDir, "outputDir is required");

  const workbook = createPlannerWorkbook(plan);
  await mkdir(outputDir, { recursive: true });

  await writeFile(join(outputDir, "base-schema.json"), `${JSON.stringify(baseSchema, null, 2)}\n`);

  const manifest = {
    generatedAt: new Date().toISOString(),
    workspaceName: clean(plan.workspaceName ?? baseSchema.name),
    importOrder: csvSpecs.map((spec) => spec.filename),
    tables: csvSpecs.map((spec) => ({
      tableName: spec.tableName,
      filename: spec.filename,
      rows: workbook[spec.key].length
    }))
  };
  await writeFile(join(outputDir, "import-manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);

  for (const spec of csvSpecs) {
    await writeFile(join(outputDir, spec.filename), toCsv(spec.headers, workbook[spec.key]));
  }

  return manifest;
}

function createQaChecklistRows({ plan, clientsById, pagesById, urlPlans }) {
  const templates = Array.isArray(plan.qaChecks) && plan.qaChecks.length > 0 ? plan.qaChecks : defaultQaCheckTemplates;

  return plan.landingPages.flatMap((page) => {
    const relatedCampaignIds = [
      ...new Set(
        urlPlans
          .filter((urlPlan) => clean(urlPlan.landingPageId) === clean(page.id))
          .map((urlPlan) => clean(urlPlan.campaignId))
          .filter(Boolean)
      )
    ];
    const client = clientsById.get(clean(page.clientId));

    return templates.map((template, index) => ({
      "QA ID": `QA-${clean(page.id)}-${String(index + 1).padStart(2, "0")}`,
      "Page ID": clean(page.id),
      "Campaign ID": relatedCampaignIds.join("; "),
      "Client Name": clean(client?.name ?? page.clientName),
      "Page Name": clean(page.name),
      "Category": clean(template.category),
      "Check Item": clean(template.item),
      "Expected Result": clean(template.expected),
      "Status": clean(template.status ?? "To check"),
      "Owner": clean(template.owner ?? plan.defaults?.qaOwner ?? "Agency QA"),
      "Evidence URL": clean(template.evidenceUrl),
      "Notes": clean(template.notes)
    }));
  });
}

function normalizeClients(plan) {
  if (Array.isArray(plan.clients) && plan.clients.length > 0) {
    return plan.clients;
  }

  const derived = new Map();
  for (const item of [...plan.campaigns, ...plan.landingPages]) {
    const clientId = clean(item.clientId);
    if (!clientId || derived.has(clientId)) {
      continue;
    }
    derived.set(clientId, {
      id: clientId,
      name: clean(item.clientName || clientId),
      defaultSource: plan.defaults?.utmSource,
      defaultMedium: plan.defaults?.utmMedium
    });
  }
  return [...derived.values()];
}

function assertPlan(plan) {
  assert(plan && typeof plan === "object", "plan must be an object");
  for (const key of ["campaigns", "landingPages", "urlPlans"]) {
    assert(Array.isArray(plan[key]), `plan.${key} must be an array`);
  }
}

function indexBy(items, key, label) {
  const map = new Map();
  for (const [index, item] of items.entries()) {
    const id = clean(item[key]);
    assert(id, `${label}[${index}].${key} is required`);
    assert(!map.has(id), `${label} contains duplicate ${key} ${id}`);
    map.set(id, item);
  }
  return map;
}

function slugParts(parts) {
  return parts
    .map(clean)
    .filter(Boolean)
    .join(" ")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function csvEscape(value) {
  const text = clean(value);
  if (/[",\n\r]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

function clean(value) {
  return value === undefined || value === null ? "" : String(value).trim();
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}
