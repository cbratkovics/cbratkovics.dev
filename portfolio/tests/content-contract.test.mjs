import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { scanText, suspiciousDocumentName } from "../scripts/publication-content-check.mjs";

async function filesBelow(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  return (await Promise.all(entries.filter((entry) => !["node_modules", ".next", ".git"].includes(entry.name)).map(async (entry) => {
    const item = path.join(directory, entry.name);
    return entry.isDirectory() ? filesBelow(item) : [item];
  }))).flat();
}
const read = (relative) => readFile(new URL(relative, import.meta.url), "utf8");
const content = await read("../data/projects.ts");
const hero = await read("../components/MinimalHero.tsx");
const config = await read("../config/site.ts");
const contact = await read("../components/Contact.tsx");
const layout = await read("../app/layout.tsx");
const navigation = await read("../components/Navigation.tsx");

const page = await read("../app/page.tsx");
const storiesComponent = await read("../components/WorkStories.tsx");
const projectsComponent = await read("../components/Projects.tsx");
const sliceBetween = (start, end) => content.slice(content.indexOf(start), content.indexOf(end));
const senior = sliceBetween('id: "senior-data-analyst"', 'id: "bi-data-analyst"');
const bi = sliceBetween('id: "bi-data-analyst"', "export const education");
const prohibitedChannels = /(?:mailto:|tel:|\bemail\b\s*[:=]|contact\s*form|booking\s+link)/i;

function ordered(haystack, terms) {
  const positions = terms.map((term) => haystack.indexOf(term));
  assert.ok(positions.every((position) => position >= 0), `missing ordered term: ${terms[positions.indexOf(-1)]}`);
  assert.deepEqual([...positions].sort((a, b) => a - b), positions);
}

test("identity and exactly two approved employer roles remain canonical", () => {
  assert.match(content, /name: "Christopher J\. Bratkovics"/);
  assert.match(content, /role: "Analytics Engineer"/);
  assert.match(content, /headline: "Analytics Engineer \| Data Modeling, Quality & Automation"/);
  assert.match(content, /eyebrow: "7\+ years in enterprise analytics"/);
  assert.match(hero, /identity\.(?:name|headline|summary|eyebrow)/);
  assert.equal((content.match(/company: "OUTFRONT Media"/g) ?? []).length, 2);
  assert.match(senior, /Senior Data Analyst \(Data Science \/ Analytics Engineering\)[\s\S]*April 2022–Present/);
  assert.match(bi, /Business Intelligence Data Analyst[\s\S]*July 2019–April 2022/);
});

test("senior role distinguishes production delivery, operational ownership and prototypes", () => {
  assert.equal((senior.match(/label: "/g) ?? []).length, 8);
  ordered(senior, ["Production reporting", "Finance application", "Occupancy modeling", "Reporting automation", "Pipeline operations", "Advertiser entity resolution", "Applied modeling", "Generative AI"]);
  for (const term of ["five advertising platforms", "deployed a Sigma application", "daily programmatic occupancy", "existing daily Airflow pipeline", "In 2025", "exact and fuzzy matching", "Prototyped churn-risk models", "K-means", "regression models", "Built and supported a generative AI application"]) assert.ok(senior.includes(term), term);
  assert.doesNotMatch(content, /earlier BI role|generative AI applications/i);
});

test("BI role preserves reporting, automation and release experience", () => {
  assert.equal((bi.match(/\{ label:/g) ?? []).length, 4);
  ordered(bi, ["Python ETL & automation", "Dimensional modeling & KPIs", "Applied machine learning", "Production release coordination"]);
  for (const term of ["repeatable extraction, transformation, and reporting workflows", "fact and dimension tables", "with external data-science specialists", "release sequencing", "phased rollout"]) assert.ok(bi.includes(term));
  assert.doesNotMatch(bi, /entity[- ]resolution|fuzzy matching/i);
});

test("education is accurate, ordered, and separate from employment", () => {
  ordered(content, ["M.S., Applied Data Science", "June 2025", "B.S., Computer Science", "December 2018", "Data Science Immersive"]);
  assert.match(content, /Non-degree training program/);
  assert.doesNotMatch(content, /GPA/);
});

test("project structure, repositories, and capability boundaries remain scoped", () => {
  // Tier contract (matches the resume's Selected Independent Projects lineup): EV Charging is the
  // flagship; Fantasy Football and NBA are featured; SQL Genius, AI Chat, and Document Intelligence
  // are additional work.
  assert.equal((content.match(/featured: true/g) ?? []).length, 4);
  assert.equal((content.match(/featured: false/g) ?? []).length, 3);
  ordered(content, ["EV Charging Data: Unified Schema", "Entity Resolution: Rules vs. Calibrated Classifier", "Fantasy Football Data Platform & Decision Lab", "NBA Stat Predictor", "SQL Genius AI | SQL Analytics Playground", "AI Chat System | Multi-Provider LLM Gateway", "Document Intelligence | Hybrid Retrieval With Visible Evidence"]);
  for (const repo of ["ev-charging-data-unified-schema", "entity-resolution", "fantasy-football-ai", "sql-genius-ai", "chatbot-ai-system", "nba-ai-ml", "document-intelligence-ai"]) assert.match(content, new RegExp(`github\\.com/cbratkovics/${repo}`));
  assert.match(content, /maintained demo defaults to local reviewed-intent\/template generation[\s\S]*legacy Python\/FastAPI Anthropic route remains optional/);
  assert.match(content, /in-memory cache with configured embeddings[\s\S]*not a production SLA[\s\S]*Redis-backed benchmark/);
});

test("football evidence keeps metric context and commit meanings distinct", () => {
  assert.match(content, /value: 4\.4909[\s\S]*value: 4\.8046/);
  assert.match(content, /5,914 player-weeks[\s\S]*2025 season[\s\S]*Historical out-of-sample season evaluation of a frozen artifact/);
  assert.match(content, /sourceArtifact: "eval-20260911-20260911-asof_v1-d333de20-rf-oos2025\.json"/);
  assert.match(content, /sourceUrl: "https:\/\/github\.com\/cbratkovics\/fantasy-football-ai\/blob\/df3e7e6dbae3446da15535176d1dee9f4f045433\/artifacts\/eval\/eval-20260911-20260911-asof_v1-d333de20-rf-oos2025\.json"/);
  assert.match(content, /verifiedOn: "2026-09-12"/);
  assert.match(content, /modelVersion: "20260911-asof_v1-d333de20"/);
  assert.match(content, /artifactCommit: "df3e7e6dbae3446da15535176d1dee9f4f045433"/);
  assert.match(content, /evaluationCodeCommit: "8e22a47cfc99ba85861cccbe63732da42feb27ab"/);
  assert.match(content, /artifactBlobSha: "80fff5584a9ed50c6d895bd99232100c9b1bd77a"/);
  assert.match(content, /relativeReduction\(footballEvaluation\)\.toFixed\(1\)/);
  assert.match(content, /frozen-model historical evaluation, not a rolling-origin result or prospectively published forecast/);
});

test("identity, metadata, navigation, and contact use canonical sources", () => {
  assert.match(config, /identity\.name/);
  assert.match(config, /jobTitle: identity\.role/);
  assert.match(contact, /SITE\.links\.github/);
  assert.match(contact, /SITE\.links\.linkedin/);
  assert.match(contact, /SITE\.author\.name/);
  const urls = [...config.matchAll(/https:\/\/[^"']+/g)].map((match) => match[0]);
  assert.deepEqual(new Set(urls), new Set(["https://cbratkovics.dev", "https://github.com/cbratkovics", "https://linkedin.com/in/cbratkovics"]));
  for (const id of ["home", "experience", "work", "projects", "skills", "impact", "contact"]) assert.ok(navigation.includes(`id: "${id}"`));
  assert.doesNotMatch([config, contact, layout].join("\n"), prohibitedChannels);
});

test("publishable repository excludes private contact, career-status copy, and documents", async () => {
  const files = (await filesBelow(fileURLToPath(new URL("..", import.meta.url)))).filter((file) => !file.includes(`${path.sep}tests${path.sep}`));
  const publicSource = (await Promise.all(files.filter((file) => /\.(?:ts|tsx|js|mjs|md|json|html|css|svg)$/i.test(file)).map((file) => readFile(file, "utf8")))).join("\n");
  assert.doesNotMatch(publicSource, prohibitedChannels);
  assert.doesNotMatch(publicSource, /available for hire|open to opportunities|selectively exploring|seeking a new role/i);
  assert.equal(files.some((file) => /(?:resume|curriculum.vitae|linkedin.export).*\.(?:pdf|docx?|txt)$/i.test(file)), false);
});

test("publication rules detect preparation guidance without reproducing matched content", () => {
  const prohibitedExamples = [
    ["interview", " preparation"].join(""),
    ["interview", " stories"].join(""),
    ["STAR", " answer"].join(""),
    ["tailor your", " resume"].join(""),
    ["recruiter", " talking points"].join(""),
  ];
  for (const example of prohibitedExamples) assert.ok(scanText(example).length > 0);
  for (const file of ["RESUME.md", "career-record-private.pdf", "docs/interview_notes.txt", "docs/résumé.docx", "notes/Resume_2026.pdf"]) assert.match(file, suspiciousDocumentName);
  for (const file of ["src/resume.ts", "docs/resume-processing.md", "docs/architecture.md"]) assert.doesNotMatch(file, suspiciousDocumentName);
  assert.match(["alignment", "notes.md"].join("-"), suspiciousDocumentName);
});

test("publication rules preserve professional and technical language", () => {
  const allowedExamples = [
    "A technical case study documents the design decision and measured result.",
    "A reviewer validated the software terms against the source artifact.",
    "Professional experience follows a clear problem, contribution, and validation narrative.",
    "The parser extracts structured fields from uploaded documents.",
  ];
  for (const example of allowedExamples) assert.deepEqual(scanText(example), []);
});

test("decision narratives and stable anchors cover every card", () => {
  assert.equal((content.match(/decisionContext:/g) ?? []).length, 14);
  assert.equal((content.match(/findingBasis:/g) ?? []).length, 14); // interface plus thirteen entries
  assert.equal((content.match(/recommendationStatus:/g) ?? []).length, 14);
  for (const id of ["reporting-modernization", "finance-inputs", "daily-occupancy", "pricing-automation", "advertiser-mappings", "applied-modeling", "operational-ai", "ev-charging-unified-schema", "entity-resolution", "fantasy-football", "sql-genius", "ai-chatbot", "nba-ml", "document-intelligence"]) assert.ok(content.includes(`id: "${id}"`));
  assert.match(storiesComponent, /story\.narrative\.finding[\s\S]*story\.narrative\.recommendation/);
  assert.match(projectsComponent, /project\.narrative\.finding[\s\S]*project\.narrative\.recommendation/);
});

test("render order, navigation, hero, and football platform hierarchy are explicit", () => {
  ordered(page, ["<MinimalHero", "<WorkStories", "<Projects", "<Experience", "<Skills", "<Impact", "<Contact"]);
  ordered(navigation, ['id: "home"', 'id: "work"', 'id: "projects"', 'id: "experience"', 'id: "skills"', 'id: "impact"', 'id: "contact"']);
  assert.match(content, /Reliable data\. Better decisions\./);
  assert.match(content, /primaryAction: \{ label: "Explore the data platform"/);
  assert.match(content, /secondaryAction: \{ label: "Trace a metric", url: "https:\/\/fantasy-football-ai\.vercel\.app\/data-platform#trace"/);
  assert.match(content, /Python produces predictions and evaluation artifacts; dbt builds tested facts and marts/);
  assert.doesNotMatch(content, /dbt (?:trains|fits) (?:the )?models?/i);
  assert.match(content, /Model card[\s\S]*dbt documentation[\s\S]*Pinned evaluation/);
});

test("entity resolution keeps labelled-fold hedges and every cited figure traces to an artifact", async () => {
  const entry = sliceBetween('id: "entity-resolution"', 'id: "fantasy-football"');
  const page = await read("../app/projects/entity-resolution/page.tsx").catch(() => "");
  for (const term of ["labelled test fold", "Unlinked records are unlabelled", "coverage is never reported as accuracy", "owner-run", "unverified accepts", "All figures scoped to v0.1.0"]) assert.ok(entry.includes(term), `missing hedge: ${term}`);
  assert.doesNotMatch(entry, /known non-match/i);
  const citations = content.slice(content.indexOf("const entityResolutionCommit"), content.indexOf("export const projects"));
  assert.match(citations, /const entityResolutionCommit = "f50d764359895ab3a4d9945ed2a8b37d77bd681c"/); // tag v0.1.0
  assert.ok(citations.includes("blob/${entityResolutionCommit}/${artifact}"));
  const figures = [...citations.matchAll(/entityResolutionArtifact\("([^"]+)", "([^"]+)", "([^"]+)"\)/g)];
  assert.ok(figures.length >= 20);
  for (const [, figure, artifact] of figures) {
    assert.ok(entry.includes(figure) || page.includes(figure), `cited figure not used in copy: ${figure}`);
    assert.match(artifact, /^artifacts\//);
  }
});


test("approved employment accomplishments retain their full wording and order", () => {
  const actual = [...content.matchAll(/\{ (?:id: "[^"]+", )?label: "([^"]+)", text: "([^"]+)" \}/g)].map(([, label, text]) => [label, text]);
  assert.deepEqual(actual, [
    [
      "Production reporting",
      "Unified five advertising platforms in Snowflake and dbt. I built source transformations, shared facts and reporting marts for Sigma, including deduplication and historical backfills."
    ],
    [
      "Finance application",
      "Built and deployed a Sigma application and dbt pipeline for financial planning data. Validated the production load against the source file and added snapshots to preserve history."
    ],
    [
      "Occupancy modeling",
      "Built daily programmatic occupancy models and tests, collaborated on direct sales models and integrated both. Business teams signed off on the daily and monthly reports."
    ],
    [
      "Reporting automation",
      "Automated a monthly pricing extract and scheduled delivery in Sigma. I compared the exports record by record across two years and found no metric differences."
    ],
    [
      "Pipeline operations",
      "Own and support an existing daily Airflow pipeline that loads source files into Snowflake and runs dbt. I investigate discrepancies and coordinate recovery with engineers and data providers."
    ],
    [
      "Advertiser entity resolution",
      "In 2025, I combined exact and fuzzy matching in SQL and Python, retained confidence scores and routed ambiguous advertiser names to human review."
    ],
    [
      "Applied modeling",
      "Prototyped churn-risk models and K-means segmentation to prioritize advertiser retention reviews. For inventory analysis, I combined regression models with peer comparisons across markets."
    ],
    [
      "Generative AI",
      "Built and supported a generative AI application that turns structured business data into editable executive communications. I worked with the data team to validate inputs and restore reliable output."
    ],
    [
      "Python ETL & automation",
      "Automated recurring reporting with Python ETL, replacing manual data preparation with repeatable extraction, transformation, and reporting workflows."
    ],
    [
      "Dimensional modeling & KPIs",
      "Designed fact and dimension tables and defined KPIs, creating reusable data structures for consistent executive reporting across business lines."
    ],
    [
      "Applied machine learning",
      "Authored and presented an applied machine-learning use case in 2021 for advertising-inventory optimization and customer-value projection with external data-science specialists."
    ],
    [
      "Production release coordination",
      "Coordinated the transition of business reporting from development to production, aligning stakeholders on release sequencing and phased rollout options to minimize disruption to active users."
    ]
  ]);
});

test("professional examples stay scoped to public outcomes across the site and README", async () => {
  const stories = sliceBetween("export const workStories", "export const deliveryHighlights");
  const readme = await read("../../README.md");
  const ids = ["reporting-modernization", "finance-inputs", "daily-occupancy", "pricing-automation", "advertiser-mappings", "operational-ai"];
  ordered(stories, ids);
  ordered(readme, ids.map(id => "#" + id));
  assert.equal((stories.match(/deliveredOutcome:/g) ?? []).length, ids.length);
  const finance = sliceBetween('id: "finance-inputs"', 'id: "daily-occupancy"');
  assert.match(finance, /deployed a self-service application/);
  assert.doesNotMatch(finance, /adopted|hours saved|signed off/i);
  for (const copy of [stories, senior, readme.split("Professional case studies describe")[0]]) {
    assert.doesNotMatch(copy, /\b[A-Z]{2,8}-\d{3,}\b|\b\d{1,3}(?:,\d{3})+\b|\$\d|\d+(?:\.\d+)?%|https?:\/\/[^\s]+\.atlassian\.net/i);
  }
  assert.match(content, /migration snapshot, all 2,624/);
  assert.match(content, /The public site presents recorded evaluations/);
});

test("engineering identity and supporting expertise stay distinct across entry points", async () => {
  const social = await read("../app/opengraph-image.tsx");
  const readme = await read("../../README.md");
  assert.match(hero, /<h1[^>]*>\{identity\.role\}<\/h1>/);
  assert.equal((hero.match(/<h1/g) ?? []).length, 1);
  for (const field of ["name", "role", "specialty", "tagline", "coreStack", "supportingExpertise"]) {
    assert.ok(hero.includes(`identity.${field}`));
    assert.ok(social.includes(`identity.${field}`));
  }
  assert.match(content, /coreStack: \["SQL", "dbt", "Snowflake", "Python", "Sigma"\]/);
  assert.match(content, /supportingExpertise: "Applied Data Science & AI"/);
  assert.match(config, /title: `\$\{identity.name\} \| \$\{identity.role\}`/);
  assert.match(config, /description: identity.description/);
  const obsolete = /(?:Data Scientist\s*[|·]\s*Analytics Engineer|Analytics Engineer\s*[|·]\s*Data Scientist)/i;
  assert.doesNotMatch([content, hero, config, layout, social, readme].join("\n"), obsolete);
  ordered(readme, ["EV Charging Data: Unified Schema", "Entity Resolution: Rules vs. Calibrated Classifier", "Fantasy Football Data Platform & Decision Lab", "NBA Stat Predictor", "SQL Genius AI", "AI Chat System", "Document Intelligence"]);
});

test("skills and professional attribution preserve engineering scope", () => {
  ordered(content.slice(content.indexOf("export const skills")), ["Core analytics engineering", "Data modeling & reliability", "Platforms & development", "Applied data science", "Applied AI & applications"]);
  for (const term of ["Data contracts", "Incremental processing", "SCD2", "Airflow", "Snowflake Notebooks", "A/B testing analysis"]) assert.ok(content.includes(term));
  assert.match(content, /I built the programmatic models and tests, collaborated on direct sales models/);
  assert.match(content, /I built the application, Python integration and SQL inputs/);
  assert.doesNotMatch(content, /implemented automated freshness monitoring/i);
  const nba = sliceBetween('id: "nba-ml"', 'id: "sql-genius"');
  assert.match(nba, /validated the warehouse on DuckDB/);
  assert.match(nba, /scheduled MotherDuck build/);
  assert.match(nba, /Nightly predictions publish separately/);
  assert.doesNotMatch(nba, /not established|nba-ai-ml\/blob\/master/);
  assert.match(nba, /both baselines available/);
  assert.match(nba, /last-10 baseline won on points, rebounds and assists across the broader 26,031-row replay/);
  assert.match(nba, /Actual minutes are unknown before tip-off/);
  const ev = sliceBetween('id: "ev-charging-unified-schema"', 'id: "entity-resolution"');
  assert.match(ev, /within-source only/);
  assert.match(ev, /does not measure waiting demand, recovered revenue, or the effect of an idle fee/);
});

test("NBA publication claims link to a specific run and immutable export", async () => {
  const readme = await read("../../README.md");
  const nba = sliceBetween('id: "nba-ml"', 'id: "sql-genius"');
  for (const entry of [nba, readme.split("\n").find(line => line.startsWith("| [NBA Stat Predictor]"))]) {
    assert.ok(entry.includes("https://github.com/cbratkovics/nba-ai-ml/actions/runs/46278210438"));
    assert.ok(entry.includes("https://huggingface.co/datasets/cbratkovics/nba-game-logs/resolve/c410bd32e6ffb18e8e87c4637087eb6f002d04a5/gold/_export_manifest.json"));
    assert.doesNotMatch(entry, /MotherDuck deployment is not established/);
  }
});

test("UK published exclusions reconcile across mutually exclusive groups", async () => {
  const page = await read("../app/projects/ev-charging-data-unified-schema/page.tsx");
  // v0.1.0 findings, dft_anomalies_population. Moved events are a subset of quarantine.
  const rows = page.match(/reconciled all ([\d,]+) rows.*?accepted ([\d,]+) rows.*?accepted another ([\d,]+) rows.*?quarantined ([\d,]+) rows, including ([\d,]+) duplicates/s);
  assert.ok(rows);
  const counts = rows.slice(1).map(value => Number(value.replaceAll(",", "")));
  assert.deepEqual(counts, [48619, 21098, 17677, 9844, 9258]);
  assert.equal(counts[0], counts[1] + counts[2] + counts[3]);
  assert.match(page, /findings-20260920T194023Z\.json/);
});

test("entity resolution separates sampling, blocking and decision calibration", async () => {
  const page = await read("../app/projects/entity-resolution/page.tsx");
  const card = sliceBetween('id: "entity-resolution"', 'id: "fantasy-football"');
  for (const copy of [page, card]) {
    assert.match(copy, /481,860 sampled Discogs masters/);
    assert.match(copy, /underconfident about its top choices/);
    assert.match(copy, /0\.897.*0\.819/);
    assert.doesNotMatch(copy, /all Discogs masters|overconfident|coverage would have equalled accuracy/i);
  }
  for (const copy of [page, card, await read("../../README.md")]) {
    assert.match(copy, /true match survived blocking, [^.]*0\.931.*?0\.850/);
  }
  assert.match(content, /"counts.discogs.sampled"/);
  assert.match(content, /"metrics.calibration.decision_level.bins"/);
});
