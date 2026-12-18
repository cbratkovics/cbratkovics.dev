export const identity = {
  name: "Christopher J. Bratkovics",
  role: "Analytics Engineer",
  headline: "Analytics Engineer | Data Modeling, Quality & Automation",
  specialty: "Data Modeling, Quality & Automation",
  eyebrow: "7+ years in enterprise analytics",
  tagline: "Reliable data. Better decisions.",
  coreStack: ["SQL", "dbt", "Snowflake", "Python", "Sigma"],
  supportingExpertise: "Applied Data Science & AI",
  description: "Analytics Engineer building reliable data models, trusted metrics, and automated workflows with SQL, dbt, Snowflake, and Python, with applied data science and AI depth.",
  summary:
    "I built the Snowflake and dbt models behind production revenue reporting across five advertising platforms. I work with business teams to define metrics, reconcile discrepancies and decide when a report is ready to replace its predecessor."
} as const;

export interface DecisionNarrative {
  decisionContext: string;
  finding: string;
  findingBasis: "Measured evaluation" | "Observed implementation" | "Design conclusion" | "Illustrative example";
  whyItMatters: string;
  recommendation: string;
  recommendationStatus: "Documented decision" | "Evidence-based interpretation" | "Proposed next step";
  ambiguity?: string;
  contribution?: string;
  validation?: string;
  deliveredOutcome?: string;
  limitations?: string;
}

export interface QuantitativeEvidence {
  metric: string;
  value: number;
  unit: string;
  baseline: { label: string; value: number; unit: string };
  population: string;
  timeWindow: string;
  evaluationType: string;
  modelVersion: string;
  sourceArtifact: string;
  sourceUrl: string;
  artifactCommit: string;
  evaluationCodeCommit: string;
  artifactBlobSha: string;
  verifiedOn: string;
}

export interface ArtifactCitation {
  figure: string;
  artifact: string;
  key: string;
  url: string;
}

export interface Project {
  id: string;
  title: string;
  summary: string;
  detail: string;
  inspect: string;
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  evidence?: { label: string; url: string }[];
  focus?: string;
  proof?: { label: string; url: string; lead?: boolean };
  primaryAction?: { label: string; url: string; prompt?: string };
  secondaryAction?: { label: string; url: string };
  narrative: DecisionNarrative;
  metric?: QuantitativeEvidence;
  /** Every figure in the entry's copy or case-study page, traced to a committed artifact key. */
  citations?: ArtifactCitation[];
  featured: boolean;
}

export interface ExperienceRole { id: string; title: string; company: string; period: string; summary: string; milestones: { id?: string; label: string; text: string }[]; }
export interface EducationEntry { credential: string; institution: string; date: string; detail?: string; }

export const experience: ExperienceRole[] = [
  {
    id: "senior-data-analyst", title: "Senior Data Analyst (Data Science / Analytics Engineering)", company: "OUTFRONT Media", period: "April 2022–Present",
    summary: "I build data models and applications for reporting, planning and analysis. I work with business teams to define the numbers, test them against source records and decide when a new report is ready to use.",
    milestones: [
      { label: "Production reporting", text: "Unified five advertising platforms in Snowflake and dbt. I built source transformations, shared facts and reporting marts for Sigma, including deduplication and historical backfills." },
      { label: "Finance application", text: "Built and deployed a Sigma application and dbt pipeline for financial planning data. Validated the production load against the source file and added snapshots to preserve history." },
      { label: "Occupancy modeling", text: "Built daily programmatic occupancy models and tests, collaborated on direct sales models and integrated both. Business teams signed off on the daily and monthly reports." },
      { label: "Reporting automation", text: "Automated a monthly pricing extract and scheduled delivery in Sigma. I compared the exports record by record across two years and found no metric differences." },
      { label: "Pipeline operations", text: "Own and support an existing daily Airflow pipeline that loads source files into Snowflake and runs dbt. I investigate discrepancies and coordinate recovery with engineers and data providers." },
      { label: "Advertiser entity resolution", text: "In 2025, I combined exact and fuzzy matching in SQL and Python, retained confidence scores and routed ambiguous advertiser names to human review." },
      { id: "applied-modeling", label: "Applied modeling", text: "Prototyped churn-risk models and K-means segmentation to prioritize advertiser retention reviews. For inventory analysis, I combined regression models with peer comparisons across markets." },
      { label: "Generative AI", text: "Built and supported a generative AI application that turns structured business data into editable executive communications. I worked with the data team to validate inputs and restore reliable output." }
    ]
  },
  {
    id: "bi-data-analyst", title: "Business Intelligence Data Analyst", company: "OUTFRONT Media", period: "July 2019–April 2022",
    summary: "Built the data pipelines and analytical models behind recurring executive reporting, combining Python automation, dimensional modeling, and KPI design with applied machine-learning collaboration.",
    milestones: [
      { label: "Python ETL & automation", text: "Automated recurring reporting with Python ETL, replacing manual data preparation with repeatable extraction, transformation, and reporting workflows." },
      { label: "Dimensional modeling & KPIs", text: "Designed fact and dimension tables and defined KPIs, creating reusable data structures for consistent executive reporting across business lines." },
      { label: "Applied machine learning", text: "Authored and presented an applied machine-learning use case in 2021 for advertising-inventory optimization and customer-value projection with external data-science specialists." },
      { label: "Production release coordination", text: "Coordinated the transition of business reporting from development to production, aligning stakeholders on release sequencing and phased rollout options to minimize disruption to active users." }
    ]
  }
];

export const education: EducationEntry[] = [
  { credential: "M.S., Applied Data Science", institution: "Bay Path University", date: "June 2025" },
  { credential: "B.S., Computer Science", institution: "University of Vermont", date: "December 2018" },
  { credential: "Data Science Immersive", institution: "General Assembly", date: "February–May 2019", detail: "Non-degree training program" }
];

const footballEvaluation: QuantitativeEvidence = {
  metric: "Mean absolute error", value: 4.4909, unit: "PPR points",
  baseline: { label: "causal trailing-mean baseline", value: 4.8046, unit: "PPR points" },
  population: "5,914 player-weeks", timeWindow: "2025 season", evaluationType: "Historical out-of-sample season evaluation of a frozen artifact",
  modelVersion: "20260911-asof_v1-d333de20", sourceArtifact: "eval-20260911-20260911-asof_v1-d333de20-rf-oos2025.json",
  sourceUrl: "https://github.com/cbratkovics/fantasy-football-ai/blob/df3e7e6dbae3446da15535176d1dee9f4f045433/artifacts/eval/eval-20260911-20260911-asof_v1-d333de20-rf-oos2025.json",
  artifactCommit: "df3e7e6dbae3446da15535176d1dee9f4f045433",
  evaluationCodeCommit: "8e22a47cfc99ba85861cccbe63732da42feb27ab",
  artifactBlobSha: "80fff5584a9ed50c6d895bd99232100c9b1bd77a",
  verifiedOn: "2026-09-12"
};

export const relativeReduction = (evidence: QuantitativeEvidence) =>
  ((evidence.baseline.value - evidence.value) / evidence.baseline.value) * 100;

const entityResolutionCommit = "f50d764359895ab3a4d9945ed2a8b37d77bd681c"; // tag v0.1.0
const entityResolutionArtifact = (figure: string, artifact: string, key: string): ArtifactCitation => ({
  figure, artifact, key,
  url: `https://github.com/cbratkovics/entity-resolution/blob/${entityResolutionCommit}/${artifact}`
});

// Verified on 2026-09-24 against the v0.1.0 artifacts. Card and case-study figures round the cited values.
const entityResolutionCitations: ArtifactCitation[] = [
  entityResolutionArtifact("482,514", "artifacts/manifest.json", "counts.musicbrainz.sampled"),
  entityResolutionArtifact("481,860", "artifacts/manifest.json", "counts.discogs.sampled"),
  entityResolutionArtifact("0.897", "artifacts/eval_rules_v1.json", "metrics.recall_overall"),
  entityResolutionArtifact("0.819", "artifacts/eval_learned_v1.json", "metrics.recall_overall"),
  entityResolutionArtifact("241,752", "artifacts/blocking_report.json", "pair_completeness.truth_pairs"),
  entityResolutionArtifact("96.3%", "artifacts/blocking_report.json", "pair_completeness.union"),
  entityResolutionArtifact("96.2%", "artifacts/blocking_report.json", "pair_completeness.after_cap"),
  entityResolutionArtifact("cap of 200", "artifacts/blocking_report.json", "candidate_cap_per_a"),
  entityResolutionArtifact("240 truth pairs", "artifacts/blocking_report.json", "pair_completeness.truth_pairs_lost_to_cap"),
  entityResolutionArtifact("7.6M candidate pairs", "artifacts/blocking_report.json", "candidate_pairs_after_cap"),
  entityResolutionArtifact("0.9946", "artifacts/eval_rules_v1.json", "metrics.at_auto_accept.precision"),
  entityResolutionArtifact("0.931", "artifacts/eval_rules_v1.json", "metrics.at_auto_accept.recall_labelled"),
  entityResolutionArtifact("0.962", "artifacts/eval_rules_v1.json", "metrics.at_auto_accept.f1"),
  entityResolutionArtifact("0.9993", "artifacts/eval_learned_v1.json", "metrics.at_auto_accept.precision"),
  entityResolutionArtifact("0.850", "artifacts/eval_learned_v1.json", "metrics.at_auto_accept.recall_labelled"),
  entityResolutionArtifact("0.919", "artifacts/eval_learned_v1.json", "metrics.at_auto_accept.f1"),
  entityResolutionArtifact("25,076", "artifacts/eval_rules_v1.json", "metrics.ambiguity_rule.review_queue"),
  entityResolutionArtifact("6,016", "artifacts/eval_learned_v1.json", "metrics.ambiguity_rule.review_queue"),
  entityResolutionArtifact("4,501", "artifacts/eval_rules_v1.json", "metrics.unverified_accepts.count"),
  entityResolutionArtifact("0.50 unlinked share", "artifacts/manifest.json", "sample.thresholds.a.unlinked_share_actual"),
  entityResolutionArtifact("13.8 GiB", "artifacts/manifest.json", "runtime.data_dir_bytes_peak"),
  entityResolutionArtifact("242,542", "artifacts/profile/musicbrainz.json", "truth.a_records_with_link_by_primary_type.Album"),
  entityResolutionArtifact("2,324,821", "artifacts/profile/musicbrainz.json", "records.albums"),
  entityResolutionArtifact("underconfident", "artifacts/eval_learned_v1.json", "metrics.calibration.decision_level.bins"),
  entityResolutionArtifact("five keys", "artifacts/blocking_report.json", "keys"), // five entries
  entityResolutionArtifact("Three methods", "artifacts/manifest.json", "methods"), // exact_v1, rules_v1, learned_v1
  entityResolutionArtifact("76%", "artifacts/eval_learned_v1.json", "metrics.ambiguity_rule.review_queue"), // 1 - 6,016 / 25,076
  entityResolutionArtifact("about a quarter", "artifacts/eval_learned_v1.json", "metrics.ambiguity_rule.review_queue"), // 6,016 / 25,076 = 0.24
  entityResolutionArtifact("0.2.0", "artifacts/manifest.json", "feature_version"),
  entityResolutionArtifact("One-to-many links", "artifacts/truth_audit.json", "in_sample.one_to_many_a") // 465; one_to_many_b = 792
];

export const decisionLabs = {
  evCharging: {
    label: "Open EV Charging Decision Lab",
    url: "https://cbratkovics.github.io/ev-charging-data-unified-schema/lab/",
    prompt: "Compare port capacity assumptions and see how much idle time falls at full inferred occupancy in Boulder."
  },
  entityResolution: {
    label: "Open Entity Resolution Decision Lab",
    url: "https://cbratkovics.github.io/entity-resolution/lab/",
    prompt: "Compare precision, recall and review volume, then inspect a record flagged for review."
  },
} as const;

export const projects: Project[] = [
  {
    id: "ev-charging-unified-schema", title: "EV Charging Data: Unified Schema",
    focus: "Source integration & data quality",
    proof: { label: "See replacement tests", url: "https://github.com/cbratkovics/ev-charging-data-unified-schema/blob/aca13913777a06894c30b594ad3af4bf0b9168e2/tests/test_dbt_gold.py" },
    summary: "I reconciled 440,575 rows from three sources in dbt and DuckDB. Tests matched a full rebuild even when a source lost every accepted session.",
    detail: "The v0.1.0 build accepted 357,606 sessions and quarantined 82,969 rows with recorded reasons. File hashes and accepted row counts identify changed sources. The pipeline removes stale facts even when no replacement rows survive validation. A failed download preserves the last usable delivery.",
    inspect: "Compare an incremental run with a full rebuild after corrections, source retirement or complete row rejection.",
    tech: ["dbt", "DuckDB", "SQL", "Python", "Data Quality", "Reconciliation"],
    githubUrl: "https://github.com/cbratkovics/ev-charging-data-unified-schema",
    primaryAction: decisionLabs.evCharging,
    secondaryAction: { label: "Read case study", url: "/projects/ev-charging-data-unified-schema" },
    narrative: {
      decisionContext: "How can incompatible public charging feeds support defensible, reproducible utilization decisions?",
      findingBasis: "Measured evaluation",
      finding: "In Boulder, 45.1% of connected time was idle after charging. At most 12.4% of connected time was idle while all inferred ports were occupied.",
      whyItMatters: "Idle time at full inferred occupancy is an upper bound of 12.4% of Boulder connected time. It does not measure waiting demand, recovered revenue, or the effect of an idle fee.",
      recommendation: "Verify port counts and look for queues before considering an idle fee.",
      recommendationStatus: "Evidence-based interpretation",
      validation: "Tests matched incremental results to full rebuilds, including when an entire source disappeared. Independent builds check deterministic output. Monthly reports separate source failures from deployment status.",
      limitations: "No source publishes station port counts. Inferred port counts are lower bounds, so published utilization is an upper bound. Utilization figures are within-source only; the sources differ in operator, place, and period and are not compared. All figures are scoped to v0.1.0."
    },
    evidence: [
      { label: "Row reconciliation", url: "https://github.com/cbratkovics/ev-charging-data-unified-schema/blob/aca13913777a06894c30b594ad3af4bf0b9168e2/artifacts/silver/silver-20260920T194003Z.json" },
      { label: "Monthly refreshes", url: "https://github.com/cbratkovics/ev-charging-data-unified-schema/actions/workflows/full-build.yml" },
      { label: "dbt docs and lineage", url: "https://cbratkovics.github.io/ev-charging-data-unified-schema/" },
      { label: "Findings", url: "https://github.com/cbratkovics/ev-charging-data-unified-schema/blob/main/docs/FINDINGS.md" }
    ], featured: true
  },
  {
    id: "entity-resolution", title: "Entity Resolution: Rules vs. Calibrated Classifier",
    focus: "Data quality & governance",
    proof: { label: "Adjudicate a disagreement", url: "https://cbratkovics.github.io/entity-resolution/lab/#/adjudicate" },
    summary: "I evaluated matches for 482,514 MusicBrainz release groups against Discogs and built a review workflow to resolve disagreements and reopen links.",
    detail: "I compared 482,514 sampled MusicBrainz album release groups with 481,860 sampled Discogs masters. MusicBrainz links supplied 241,752 in-scope truth pairs. Multi-key blocking retains 96.2% of truth pairs after a per-record cap of 200, leaving 7.6M candidate pairs. Three methods share one normaliser: an exact-match rule, a weighted-score rules baseline, and one scikit-learn classifier calibrated on a held-out fold. A dbt bronze/silver/gold warehouse on DuckDB carries the mapping; a CI number checker fails the build when any cited figure lacks a matching artifact key.",
    inspect: "Try the simulated disagreement. Approve a link, reopen it and check that it leaves the export while its history remains.",
    tech: ["Python", "scikit-learn", "dbt", "DuckDB", "Record linkage", "Calibration"],
    githubUrl: "https://github.com/cbratkovics/entity-resolution",
    primaryAction: decisionLabs.entityResolution,
    secondaryAction: { label: "Read case study", url: "/projects/entity-resolution" },
    narrative: {
      decisionContext: "When does a learned matcher earn its place over a well-designed rules baseline?",
      findingBasis: "Measured evaluation",
      finding: "At different thresholds, the classifier queued 76% fewer records than rules across the test fold (6,016 vs. 25,076). Among labelled records whose true match survived blocking, auto-accept recall fell from 0.931 to 0.850.",
      whyItMatters: "Across the full labelled test fold, including matches lost during blocking, recall fell from 0.897 to 0.819. Rules scored 0.962 F1 using recall after blocking. Auto-accept precision rose from 0.9946 to 0.9993 with the classifier. Unlinked records are unlabelled, so coverage is never reported as accuracy.",
      recommendation: "Keep rules when missed links are costly. Consider the classifier when review capacity is limited.",
      recommendationStatus: "Evidence-based interpretation",
      validation: "The browser checks scenario, snapshot, evidence and review history. Reviewer aliases are self-reported. Rulings stay separate from benchmark labels and measured outcomes.",
      limitations: "The full build is owner-run; its ~13.8 GiB data peak does not fit a hosted runner, so CI verifies committed artifacts only. The methods use different tier thresholds, so recall and coverage differ. On labelled test records the classifier was underconfident about its top choices. The observed match rate exceeded the mean predicted probability in every populated bin. The 4,501 unverified accepts from rules are excluded from every accuracy figure. All figures scoped to v0.1.0."
    },
    evidence: [
      { label: "Review workflow", url: "https://github.com/cbratkovics/entity-resolution/blob/main/docs/ADJUDICATION.md" },
      { label: "Results site", url: "https://cbratkovics.github.io/entity-resolution/" },
      { label: "Findings", url: "https://github.com/cbratkovics/entity-resolution/blob/main/docs/FINDINGS.md" },
      { label: "Methods card", url: "https://github.com/cbratkovics/entity-resolution/blob/main/docs/METHODS_CARD.md" }
    ],
    citations: entityResolutionCitations, featured: true
  },
  {
    id: "fantasy-football", title: "Fantasy Football Data Platform & Decision Lab",
    focus: "Data contracts & migration",
    proof: { lead: true, label: "Try the v2 dashboard", url: "https://fantasy-football-ai.vercel.app/performance#decision-policy" },
    summary: "I moved a dashboard to a v2 dbt mart while keeping the v1 API available for existing clients and rollback.",
    detail: `Python produces predictions and evaluation artifacts; dbt builds tested facts and marts. The warehouse tracks SCD2 player history and restates four periods on incremental runs. A separate frozen-model evaluation measured ${relativeReduction(footballEvaluation).toFixed(1)}% lower MAE than the causal trailing mean across ${footballEvaluation.population} in 2025.`,
    inspect: "Switch between v2 and the legacy API with the same season and threshold. Check each export date before comparing results.",
    tech: ["SQL", "dbt", "MotherDuck", "DuckDB", "Python", "SCD2"],
    githubUrl: "https://github.com/cbratkovics/fantasy-football-ai", liveUrl: "https://fantasy-football-ai.vercel.app/data-platform", liveLabel: "Explore the data platform", metric: footballEvaluation,
    primaryAction: { label: "Explore the data platform", url: "https://fantasy-football-ai.vercel.app/data-platform" },
    secondaryAction: { label: "Trace a metric", url: "https://fantasy-football-ai.vercel.app/data-platform#trace" },
    narrative: {
      decisionContext: "How can a dashboard adopt new metrics without breaking existing clients?",
      findingBasis: "Observed implementation", finding: "In the November 10, 2026 migration snapshot, all 2,624 rows matched on shared fields. The dashboard now shows how often predictions fall within three PPR points and how often intervals contain actual scores.",
      whyItMatters: "Each version reads a single release. Independent tests recompute both new rates from player outcomes and preserve nulls when no results are available.",
      recommendation: "Block publication on contract drift. Keep the last verified release available.", recommendationStatus: "Documented decision",
      validation: "The weekly job checks grain, field types, counts, nulls and values before publishing. A HOLD preserves earlier projections and reports the failed attempt separately.",
      limitations: "The 4.4909 versus 4.8046 PPR-point result is a frozen-model historical evaluation, not a rolling-origin result or prospectively published forecast."
    },
    evidence: [
      { label: "Migration and rollback", url: "https://github.com/cbratkovics/fantasy-football-ai/blob/main/docs/adr/0035-policy-panel-migration.md" },
      { label: "Verified export", url: "https://github.com/cbratkovics/fantasy-football-ai/blob/4f2505ba5cfece56a1108c6d93eae9b607e6782e/artifacts/marts/_export_manifest.json" },
      { label: "Weekly status", url: "https://fantasy-football-ai.vercel.app/predictions" },
      { label: "Model card", url: "https://github.com/cbratkovics/fantasy-football-ai/blob/main/docs/MODEL_CARD.md" },
      { label: "dbt documentation", url: "https://cbratkovics.github.io/fantasy-football-ai/" },
      { label: "Pinned evaluation", url: footballEvaluation.sourceUrl }
    ], featured: true
  },
  {
    id: "nba-ml", title: "NBA Stat Predictor",
    focus: "Evaluation & monitoring",
    proof: { lead: true, label: "Check publication status", url: "https://nba-ai-ml.vercel.app/#publication" },
    summary: "I reconciled model errors against historical replays in dbt and built separate freshness checks for nightly predictions and weekly evaluation exports.",
    detail: "I validated the warehouse on DuckDB. On November 29, 2026, the scheduled MotherDuck build completed without dbt warnings or errors and published 17 gold marts, 10 also available as JSON. The site reads exported files. Nightly predictions publish separately, so a successful warehouse refresh cannot establish slate freshness.",
    inspect: "Compare the warehouse run with the export manifest, then trace the replay back to the evaluation reports. The replay covered 22,075 of the 22,244 eligible holdout rows. Points MAE differed by +0.0021, within the 0.05 replay tolerance.",
    narrative: {
      decisionContext: "Does a lower holdout error justify using the model before tip-off?",
      findingBasis: "Measured evaluation",
      finding: "LightGBM lowered points MAE from 4.908 to 4.764 on the restricted 2025–26 holdout. The last-10 baseline won on points, rebounds and assists across the broader 26,031-row replay.",
      whyItMatters: "The holdout comparison required at least 10 observed minutes and both baselines available. Actual minutes are unknown before tip-off.",
      recommendation: "Use the last-10 mean for pregame decisions. The restricted test relied on minutes known only after the game.",
      recommendationStatus: "Evidence-based interpretation",
      limitations: "The replay measures historical performance. Weekly exports and current predictions have independent publication schedules."
    },
    tech: ["SQL", "dbt", "DuckDB", "MotherDuck", "Python", "LightGBM", "GitHub Actions"],
    secondaryAction: { label: "Explore the replay", url: "https://nba-ai-ml.vercel.app/replay" },
    githubUrl: "https://github.com/cbratkovics/nba-ai-ml", liveUrl: "https://nba-ai-ml.vercel.app", liveLabel: "Project overview",
    evidence: [
      { label: "Warehouse run", url: "https://github.com/cbratkovics/nba-ai-ml/actions/runs/46278210438" },
      { label: "Export manifest", url: "https://huggingface.co/datasets/cbratkovics/nba-game-logs/resolve/c410bd32e6ffb18e8e87c4637087eb6f002d04a5/gold/_export_manifest.json" },
      { label: "dbt lineage", url: "https://cbratkovics.github.io/nba-ai-ml/" },
      { label: "Incident history", url: "https://github.com/cbratkovics/nba-ai-ml/blob/main/docs/PUBLICATION.md" },
      { label: "Agent brief", url: "https://nba-ai-ml.vercel.app/brief" },
      { label: "Reconciliation notes", url: "https://github.com/cbratkovics/nba-ai-ml/blob/main/docs/reconciliation.md" }
    ], featured: true
  },
  {
    id: "sql-genius", title: "SQL Genius AI | SQL Analytics Playground",
    summary: "An inspectable browser analytics workflow: explore a synthetic sample schema, draft or edit SQL, explicitly run an accepted read-only query in SQLite, preview bounded results, and export CSV.",
    detail: "The maintained demo defaults to local reviewed-intent/template generation with a conservative schema fallback, separate generation and execution, and synthetic fixtures. A legacy Python/FastAPI Anthropic route remains optional for private compatibility; the browser demo does not call it by default.",
    inspect: "Inspect the maintained local generator, browser SQLite execution, editable query flow, read-only policy, bounded previews, CSV export, and evidence notes. Policy checks narrow behavior but do not prove SQL correctness, tenant security, or a hardened sandbox.",
    narrative: {
      decisionContext: "How can generated SQL remain inspectable and under human control?", findingBasis: "Design conclusion",
      finding: "A syntactically accepted query does not establish that its metric answers the intended business question.", whyItMatters: "Even an illustrative question such as ‘best customers’ requires a definition, time window, and eligible population.",
      recommendation: "Inspect the schema, define the metric and population, review the editable SQL, and deliberately execute it.", recommendationStatus: "Evidence-based interpretation",
      limitations: "Read-only checks do not independently prove semantic correctness, tenant isolation, or a hardened sandbox."
    },
    tech: ["TypeScript", "Next.js", "Browser SQLite", "Local templates", "Read-only policy"],
    githubUrl: "https://github.com/cbratkovics/sql-genius-ai", liveUrl: "https://sql-genius-ai.vercel.app/demo", liveLabel: "Open playground",
    evidence: [{ label: "Implementation evidence", url: "https://github.com/cbratkovics/sql-genius-ai/blob/main/docs/PORTFOLIO_EVIDENCE.md" }], featured: false
  },
  {
    id: "ai-chatbot", title: "AI Chat System | Multi-Provider LLM Gateway",
    summary: "The public site presents recorded evaluations. The FastAPI and Next.js gateway runs locally with streaming, provider failover, caching and request telemetry.",
    detail: "A scoped 2026-09-09 localhost run from a dirty working tree used an in-memory cache with configured embeddings: failover checks passed 10/10 and SSE checks passed 20/20. The 68-pair semantic-cache run measured 56.6% precision, 90.9% recall, and 23 false positives.",
    inspect: "Inspect the committed evaluation routines and presentation. The simulated primary failure occurred before its request; these checks are not a production SLA, real-timeout guarantee, or Redis-backed benchmark, and cache behavior is configuration-dependent.",
    narrative: {
      decisionContext: "When is semantic response reuse worth the cost of a wrong answer?", findingBasis: "Measured evaluation",
      finding: "In the scoped local run, similarity-based reuse produced 23 false positives and 56.6% precision.", whyItMatters: "A cache hit or avoided provider call is not useful when it returns an answer to a different question.",
      recommendation: "Evaluate false-positive costs and workload fit before enabling semantic reuse; treat bypass rules or threshold changes as proposals, not shipped policy.", recommendationStatus: "Proposed next step",
      limitations: "The localhost, in-memory-cache run came from a dirty working tree and is not a production reliability or Redis benchmark."
    },
    tech: ["Python", "FastAPI", "Next.js", "SSE", "Caching", "Telemetry"],
    githubUrl: "https://github.com/cbratkovics/chatbot-ai-system", liveUrl: "https://chatbot-ai-system.vercel.app", liveLabel: "View recorded evaluations",
    evidence: [
      { label: "System evaluations", url: "https://chatbot-ai-system.vercel.app/evals" },
      { label: "Committed benchmark", url: "https://github.com/cbratkovics/chatbot-ai-system/blob/main/evals/results/latest.md" }
    ], featured: false
  },
  {
    id: "document-intelligence", title: "Document Intelligence | Hybrid Retrieval With Visible Evidence",
    summary: "A hybrid retrieval service that shows its work: every passage reports its BM25 rank, dense rank, and reciprocal-rank-fused rank, so you can see why a result surfaced and which retriever found it.",
    detail: "The maintained demo runs BM25 alongside ONNX MiniLM embeddings behind a Next.js proxy. It is retrieval-only by design: no LLM is called. Uploads are size-limited, rate-limited, scoped to the visitor's session, and evicted oldest-first. Curated example questions illustrate retrieval differences; they are not quality measurements.",
    inspect: "Try an exact-identifier question, a paraphrase question, and the fusion example where neither retriever ranks the answer first, then compare the BM25, dense, and fused columns. In the repository, inspect the staged ingestion lifecycle, the demo-safety test that blocks any paid-provider call, and the engineering case study.",
    narrative: {
      decisionContext: "How can a user inspect why unstructured evidence was retrieved?", findingBasis: "Illustrative example",
      finding: "Lexical and dense retrieval can surface different passages, and visible component ranks show which method contributed to a fused result.", whyItMatters: "Rank visibility helps inspect relevance and provenance, but does not itself establish correctness.",
      recommendation: "Review the passage, source context, available version and scope, and relevance before relying on it.", recommendationStatus: "Evidence-based interpretation",
      limitations: "Curated questions are demonstrations, not retrieval-quality results; session filtering is not authenticated tenant isolation."
    },
    tech: ["Python", "FastAPI", "BM25", "ONNX embeddings", "Chroma", "Next.js", "Hugging Face Spaces"],
    githubUrl: "https://github.com/cbratkovics/document-intelligence-ai", liveUrl: "https://frontend-doc-intel.vercel.app", liveLabel: "Live demo",
    evidence: [{ label: "Engineering case study", url: "https://github.com/cbratkovics/document-intelligence-ai/blob/main/docs/ENGINEERING_CASE_STUDY.md" }],
    featured: false
  }
];

export const skills = {
  "Core analytics engineering": [...identity.coreStack],
  "Data modeling & reliability": ["Dimensional modeling", "ETL / ELT", "Source integration", "Data contracts", "dbt testing", "Reconciliation", "Controlled backfills", "Incremental processing", "SCD2"],
  "Platforms & development": ["DuckDB", "MotherDuck", "PostgreSQL", "Airflow", "Git", "GitHub Actions", "Docker", "AWS", "S3", "Snowflake Notebooks"],
  "Applied data science": ["pandas", "NumPy", "scikit-learn", "Random forests", "LightGBM", "Regression", "K-means", "Entity resolution", "Feature engineering", "Model evaluation", "Time-aware evaluation", "Baseline comparison", "A/B testing analysis"],
  "Applied AI & applications": ["FastAPI", "Next.js", "LLM APIs", "Retrieval", "SSE streaming", "Caching", "Telemetry"]
};

export const workStories: Array<{ id: string; title: string; narrative: DecisionNarrative }> = [
  { id: "reporting-modernization", title: "Five-source reporting modernization", narrative: {
    decisionContext: "How can five advertising platforms feed one report?",
    ambiguity: "Two sources can use the same field name for different measures.",
    contribution: "I built the source transformations, shared facts and reporting marts. I kept each platform’s file selection and deduplication rules in its source model.",
    validation: "I compared equivalent reporting periods and populations, then traced differences back to source records.",
    findingBasis: "Observed implementation", finding: "Comparing gross and net amounts can make a correct data load look incomplete.",
    whyItMatters: "The revenue definition determines which totals can be compared.",
    recommendation: "Agree on the revenue definition for each source before comparing totals across systems.", recommendationStatus: "Documented decision",
    deliveredOutcome: "I brought five advertising platforms into one production revenue reporting workflow in Sigma. Snowflake and dbt models give each source a common structure while preserving its business rules."
  }},
  { id: "finance-inputs", title: "Validated uploads for Finance", narrative: {
    decisionContext: "How can Finance submit revisions while protecting existing reports?",
    ambiguity: "A file can load successfully even when its contents are incomplete.",
    contribution: "I built the upload and review steps in Sigma, connected them to dbt models and added snapshots to retain prior versions.",
    validation: "I tested invalid inputs, reconciled the production load to the file total and checked the downstream models.",
    findingBasis: "Observed implementation", finding: "Checking both the individual records and the total catches different kinds of errors.",
    whyItMatters: "Reviewers need to see which inputs need attention before saving a revision.",
    recommendation: "Show actionable validation messages and require a matching control total before saving.", recommendationStatus: "Documented decision",
    deliveredOutcome: "I built and deployed a self-service application for Finance to review planning data before saving it. The production load matched the source file to the cent."
  }},
  { id: "daily-occupancy", title: "Daily occupancy without double-counted capacity", narrative: {
    decisionContext: "How should a daily utilization measure roll up across sales channels?",
    ambiguity: "Several sales records can share one unit of physical capacity.",
    contribution: "I built the programmatic models and tests, collaborated on direct sales models and integrated the two into daily reporting.",
    validation: "I checked individual units and aggregated totals, tested missing data separately from zero and reconciled monthly results with business users.",
    findingBasis: "Design conclusion", finding: "Averaging daily percentages gives each day equal weight even when the available capacity varies.",
    whyItMatters: "A denominator repeated across sales records distorts utilization.",
    recommendation: "Sum sold activity and available capacity separately, then divide at the requested reporting level.", recommendationStatus: "Documented decision",
    deliveredOutcome: "I integrated direct and programmatic sales into daily models that count shared capacity once. Business users signed off on daily and monthly occupancy reporting and approved retiring the legacy monthly report."
  }},
  { id: "pricing-automation", title: "Automated monthly pricing reports", narrative: {
    decisionContext: "When is a recurring extract ready to run without manual preparation?",
    ambiguity: "A scheduled job can start on time while its inputs are still incomplete.",
    contribution: "I built a dbt model and a readiness check that blocks processing when upstream data is incomplete. I scheduled delivery through Sigma.",
    validation: "I independently rebuilt the earlier calculations and compared records, including missing values, across two years of exports.",
    findingBasis: "Observed implementation", finding: "The automated output preserved the existing report’s measures at the level of individual records.",
    whyItMatters: "Matching totals can hide errors that cancel each other out.",
    recommendation: "Check readiness before processing and reconcile at the level where users consume the data.", recommendationStatus: "Documented decision",
    deliveredOutcome: "I replaced a manual monthly pricing extract with a tested dbt model and scheduled Sigma delivery. Record-level comparisons across two years found no metric differences."
  }},
  { id: "advertiser-mappings", title: "Advertiser matching with human review", narrative: {
    decisionContext: "Which advertiser records can be linked reliably?",
    ambiguity: "A generic name can look like a strong match for several different businesses.",
    contribution: "In 2025, I used SQL for exact matches and Python to standardize and compare unresolved names. I preserved the match method, score and review status.",
    validation: "I reviewed ambiguous groupings and mismatched numbers in otherwise similar names.",
    findingBasis: "Design conclusion", finding: "Match coverage tells us how many records received a link. Accuracy requires checking whether those links are correct.",
    whyItMatters: "A false match can attribute activity to the wrong account.",
    recommendation: "Keep the evidence for each match and route ambiguous links to a reviewer.", recommendationStatus: "Documented decision",
    deliveredOutcome: "I linked external advertiser records to internal accounts with SQL and Python. Reviewers could inspect the match evidence and correct uncertain links."
  }},
  { id: "operational-ai", title: "Reliable inputs for AI-assisted communications", narrative: {
    decisionContext: "How can reviewers check a generated draft against the underlying data?",
    ambiguity: "A fluent summary can still misrepresent the figures it describes.",
    contribution: "I built the application, Python integration and SQL inputs, and refined the drafts with business reviewers.",
    validation: "I traced a reporting discrepancy through the application, coordinated the data correction and checked the restored output against the report.",
    findingBasis: "Observed implementation", finding: "Checking the source data first narrowed the investigation and helped restore reliable drafts.",
    whyItMatters: "Reviewers need an independent reference for the figures in a draft.",
    recommendation: "Verify the input data and compare the generated text to the report before use.", recommendationStatus: "Evidence-based interpretation",
    deliveredOutcome: "I built and supported a generative AI application that turns structured business data into editable executive communications. I worked with the data team to verify the figures during recovery."
  }}
];

export const deliveryHighlights = [
  { icon: "calendar", value: "7+ years", label: "Enterprise analytics", description: "From business intelligence and Python automation to production data models and applications." },
  { icon: "sources", value: "5 platforms", label: "Revenue reporting", description: "One reporting foundation in Snowflake, dbt and Sigma with source-specific validation." },
  { icon: "target", value: "Reconciled", label: "Finance application", description: "The production load matched its source total to the cent." },
  { icon: "recovery", value: "Automated", label: "Monthly pricing reports", description: "Scheduled delivery with readiness checks and record-level comparisons across two years." }
] as const;
