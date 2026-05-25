#!/usr/bin/env node
import { readPlanFile, writePlannerFiles } from "../src/campaign-planner.mjs";

try {
  const options = parseArgs(process.argv.slice(2));

  if (options.help || !options.input || !options.outDir) {
    printHelp();
    process.exitCode = options.help ? 0 : 1;
  } else {
    const plan = await readPlanFile(options.input);
    const manifest = await writePlannerFiles({ plan, outputDir: options.outDir });
    console.log(`Generated ${manifest.tables.length} Airtable import files in ${options.outDir}`);
    for (const table of manifest.tables) {
      console.log(`- ${table.filename}: ${table.rows} rows`);
    }
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}

function parseArgs(args) {
  const options = {};
  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    if (arg === "--help" || arg === "-h") {
      options.help = true;
    } else if (arg === "--input") {
      options.input = args[index + 1];
      index += 1;
    } else if (arg === "--out-dir") {
      options.outDir = args[index + 1];
      index += 1;
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }
  return options;
}

function printHelp() {
  console.log(`AdPages Airtable Campaign Planner

Usage:
  adpages-airtable-campaign-planner --input plan.json --out-dir output-folder

Options:
  --input    Local campaign plan JSON file.
  --out-dir  Output folder for Airtable schema, import manifest, and CSV files.
  --help     Show this help text.
`);
}
