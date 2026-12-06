#!/usr/bin/env node
/**
 * Automated 4-Layer De-Identification & Structural Integrity Linter
 *
 * Verifies all public dataset files in ./datasets/ (JSON & CSV) for:
 *   1. Valid JSON syntax & non-empty object/array payloads
 *   2. Valid CSV syntax & consistent column counts across all rows
 *   3. ZERO 10-digit individual NPI numbers
 *   4. ZERO telephone numbers
 *   5. ZERO personal email addresses inside dataset files
 *   6. ZERO personal clinician / celebrity aesthetician names or honorifics (Dr. X, DDS, DMD, MD)
 *
 * Usage:
 *   node scripts/verify_deidentification.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");
const DATASETS_DIR = path.join(REPO_ROOT, "datasets");

const NPI_REGEX = /\b[12]\d{9}\b/g;
const TEN_DIGIT_REGEX = /\b\d{10}\b/g;
const PHONE_REGEX = /(?:\(\d{3}\)\s*\d{3}[-.\s]\d{4}|\b\d{3}[-.]\d{3}[-.]\d{4}\b)/g;
const EMAIL_REGEX = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
const CLINICIAN_TITLE_REGEX =
  /\b(?:Dr\.\s+(?!Implant\b)[A-Z][a-z]+|[A-Z][a-z]+\s+[A-Z][a-z]+,\s*(?:DDS|DMD|MD|DO|NP|PA|RN))\b/g;

// Known personal clinician names from legacy internal drafts that must NEVER appear publicly
const FORBIDDEN_PERSONAL_NAMES = [
  "Matthew Holtan",
  "Randold Binns",
  "Eugenio Aquino",
  "Denise C. Gay",
  "Denise Gay",
  "Long Huynh",
  "Mark M. Makram",
  "Mark Makram",
  "William Sullivan",
  "Christopher Stanosheck",
  "Stacey D. Vlachos",
  "Stacey Vlachos",
  "Robert Bracho",
  "Matthew Keller",
  "Fady Fakhoury",
  "Alan Rembos",
  "John Pasicznyk",
  "Elena Vance",
];

function parseCsvLine(line) {
  const fields = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      fields.push(current);
      current = "";
    } else {
      current += ch;
    }
  }
  fields.push(current);
  return fields;
}

function validateCsv(content, filename) {
  const lines = content
    .split(/\r?\n/)
    .map((l) => l.trimEnd())
    .filter((l) => l.length > 0);
  if (lines.length < 2) {
    return [`${filename}: CSV must contain a header row and at least 1 data row`];
  }
  const headerCols = parseCsvLine(lines[0]);
  const errors = [];
  for (let i = 1; i < lines.length; i += 1) {
    const cols = parseCsvLine(lines[i]);
    if (cols.length !== headerCols.length) {
      errors.push(
        `${filename}:${i + 1}: Expected ${headerCols.length} columns, got ${cols.length}`
      );
    }
  }
  return errors;
}

function scanTextForPii(text, label) {
  const issues = [];

  const npis = text.match(NPI_REGEX);
  if (npis) {
    issues.push(`${label}: Potential 10-digit NPI detected (${npis.join(", ")})`);
  }

  const tenDigits = text.match(TEN_DIGIT_REGEX);
  if (tenDigits) {
    issues.push(`${label}: 10-digit numeric identifier detected (${tenDigits.join(", ")})`);
  }

  const phones = text.match(PHONE_REGEX);
  if (phones) {
    issues.push(`${label}: Phone number detected (${phones.join(", ")})`);
  }

  const emails = text.match(EMAIL_REGEX);
  if (emails) {
    issues.push(`${label}: Email address detected inside dataset (${emails.join(", ")})`);
  }

  const clinicianTitles = text.match(CLINICIAN_TITLE_REGEX);
  if (clinicianTitles) {
    issues.push(
      `${label}: Personal clinician title/credential pattern detected (${clinicianTitles.join(", ")})`
    );
  }

  const lower = text.toLowerCase();
  for (const name of FORBIDDEN_PERSONAL_NAMES) {
    if (lower.includes(name.toLowerCase())) {
      issues.push(`${label}: Forbidden personal clinician name detected (${name})`);
    }
  }

  return issues;
}

function main() {
  if (!fs.existsSync(DATASETS_DIR)) {
    console.error(`ERROR: datasets directory not found at ${DATASETS_DIR}`);
    process.exit(1);
  }

  const datasetFiles = fs
    .readdirSync(DATASETS_DIR)
    .filter((f) => f.endsWith(".json") || f.endsWith(".csv"))
    .sort();

  if (datasetFiles.length === 0) {
    console.error("ERROR: No .json or .csv files found in datasets/");
    process.exit(1);
  }

  const allErrors = [];
  const summaryRows = [];

  for (const file of datasetFiles) {
    const fullPath = path.join(DATASETS_DIR, file);
    const content = fs.readFileSync(fullPath, "utf8");
    const fileErrors = [];

    if (file.endsWith(".json")) {
      try {
        const parsed = JSON.parse(content);
        if (
          parsed === null ||
          (Array.isArray(parsed) && parsed.length === 0) ||
          (typeof parsed === "object" && Object.keys(parsed).length === 0)
        ) {
          fileErrors.push(`${file}: JSON payload is empty`);
        }
      } catch (err) {
        fileErrors.push(`${file}: Invalid JSON (${err.message})`);
      }
    } else if (file.endsWith(".csv")) {
      fileErrors.push(...validateCsv(content, file));
    }

    fileErrors.push(...scanTextForPii(content, `datasets/${file}`));

    summaryRows.push({
      file: `datasets/${file}`,
      bytes: Buffer.byteLength(content, "utf8"),
      status: fileErrors.length === 0 ? "PASS" : "FAIL",
      issues: fileErrors.length,
    });
    allErrors.push(...fileErrors);
  }

  // Also scan README.md, METHODOLOGY.md, and parent articles/ for personal names, phones, and 10-digit NPIs
  const proseTargets = [
    path.join(REPO_ROOT, "README.md"),
    path.join(REPO_ROOT, "METHODOLOGY.md"),
  ];
  const articlesDir = path.resolve(REPO_ROOT, "..", "articles");
  if (fs.existsSync(articlesDir)) {
    for (const f of fs.readdirSync(articlesDir).filter((x) => x.endsWith(".md"))) {
      proseTargets.push(path.join(articlesDir, f));
    }
  }

  for (const target of proseTargets) {
    if (!fs.existsSync(target)) continue;
    const text = fs.readFileSync(target, "utf8");
    const rel = path.relative(path.resolve(REPO_ROOT, ".."), target);
    const issues = [];

    const npis = text.match(NPI_REGEX);
    if (npis) issues.push(`${rel}: Potential 10-digit NPI (${npis.join(", ")})`);
    const phones = text.match(PHONE_REGEX);
    if (phones) issues.push(`${rel}: Phone number (${phones.join(", ")})`);
    const clinicianTitles = text.match(CLINICIAN_TITLE_REGEX);
    if (clinicianTitles) {
      issues.push(`${rel}: Personal clinician name/title (${clinicianTitles.join(", ")})`);
    }
    const lower = text.toLowerCase();
    for (const name of FORBIDDEN_PERSONAL_NAMES) {
      if (lower.includes(name.toLowerCase())) {
        issues.push(`${rel}: Forbidden personal name (${name})`);
      }
    }

    summaryRows.push({
      file: rel,
      bytes: Buffer.byteLength(text, "utf8"),
      status: issues.length === 0 ? "PASS" : "FAIL",
      issues: issues.length,
    });
    allErrors.push(...issues);
  }

  console.log("=== De-Identification & Structural Verification Report ===");
  console.table(summaryRows);

  if (allErrors.length > 0) {
    console.error("\nFAILURES DETECTED:");
    for (const err of allErrors) {
      console.error(` - ${err}`);
    }
    process.exit(1);
  }

  console.log(
    `\nALL CHECKS PASSED: ${summaryRows.length} files verified (0 NPIs, 0 phones, 0 personal names, 0 dataset emails, 100% valid JSON/CSV).`
  );
}

main();
