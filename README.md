# Christopher J. Bratkovics | Analytics Engineering Portfolio

**Analytics Engineer | Data Modeling, Quality & Automation**

## Reliable data. Better decisions.

Analytics Engineer with 7+ years in enterprise analytics, building Snowflake/dbt data models, production pipelines, and business-facing data products. I combine hands-on development with source reconciliation, business-rule validation, and applied data science to turn messy source data into reliable reporting and decision support.

**Core stack:** SQL, dbt, Snowflake, Python, Sigma. **Supporting depth:** Applied Data Science & AI.

[Explore the portfolio](https://cbratkovics.dev) · [Selected professional work](https://cbratkovics.dev/#work) · [Independent projects](https://cbratkovics.dev/#projects)

## How I approach data problems

- **Start with the decision.** Clarify the business question, intended action, relevant population, and metric definitions before choosing an implementation.
- **Build a dependable foundation.** Clean and integrate sources, define the grain of each model, and preserve meaningful business rules.
- **Validate beyond the headline number.** Reconcile populations and calculations, investigate exceptions, and distinguish measured results from assumptions.
- **Automate repeatable work.** Turn recurring preparation, transformation, and validation into maintainable workflows with visible failure conditions.
- **Make the recommendation explicit.** Explain what was found, why it matters, what to do next, and what uncertainty remains.

## Selected professional work

At OUTFRONT Media I build reporting models, financial applications and automation. These examples cover the decisions behind each implementation and the checks I used to validate it.

| Case study | Finding and practical takeaway |
| --- | --- |
| [Five-source reporting modernization](https://cbratkovics.dev/#reporting-modernization) | I unified five feeds in Snowflake and dbt for production Sigma reporting. Comparing revenue requires consistent definitions across sources. |
| [Validated uploads for Finance](https://cbratkovics.dev/#finance-inputs) | I deployed an application that checks records and control totals before saving revisions. The production load matched its source total to the cent. |
| [Daily occupancy without double-counted capacity](https://cbratkovics.dev/#daily-occupancy) | I integrated direct and programmatic sales while counting shared capacity once. Business users approved retiring the legacy monthly report. |
| [Automated monthly pricing reports](https://cbratkovics.dev/#pricing-automation) | I scheduled the monthly extract after independent record-level comparisons across two years found no metric differences. |
| [Advertiser matching with human review](https://cbratkovics.dev/#advertiser-mappings) | I combined SQL and Python matching with reviewable evidence for uncertain links. |
| [Reliable inputs for AI-assisted communications](https://cbratkovics.dev/#operational-ai) | I built and supported an application that grounds editable executive drafts in structured business data. |

Professional case studies describe employer work separately from the independent implementations below. Contribution and collaboration boundaries are documented within each case.

## Independent projects

The four featured projects lead with integration, reusable models, data quality, and reconciled reporting. Modeling results provide supporting evidence with their populations and limitations intact.

| Featured project | Engineering focus and supporting evidence |
| --- | --- |
| [EV Charging Data: Unified Schema](https://github.com/cbratkovics/ev-charging-data-unified-schema) | Three sources reconciled to 357,606 accepted sessions and 82,969 quarantined rows. [Incremental tests](https://github.com/cbratkovics/ev-charging-data-unified-schema/blob/main/tests/test_dbt_gold.py) matched full rebuilds even after complete quarantine or retirement of a source. Up to 12.4% of Boulder connected time was idle at full inferred occupancy. Waiting demand remains unknown. **[EV Charging Decision Lab](https://cbratkovics.github.io/ev-charging-data-unified-schema/lab/)** · [Case study](https://cbratkovics.dev/projects/ev-charging-data-unified-schema) · [dbt lineage](https://cbratkovics.github.io/ev-charging-data-unified-schema/) |
| [Entity Resolution: Rules vs. Calibrated Classifier](https://github.com/cbratkovics/entity-resolution) | Across the test fold, the classifier queued 6,016 records versus 25,076 for rules at different thresholds. Among labelled records whose true match survived blocking, auto-accept recall fell from 0.931 to 0.850. [Adjudicate a disputed match](https://cbratkovics.github.io/entity-resolution/lab/#/adjudicate) and reopen it to remove it from the mapping. **[Entity Resolution Decision Lab](https://cbratkovics.github.io/entity-resolution/lab/)** · [Case study](https://cbratkovics.dev/projects/entity-resolution) · [Methods](https://github.com/cbratkovics/entity-resolution/blob/main/docs/METHODS_CARD.md) |
| [Fantasy Football Data Platform & Decision Lab](https://github.com/cbratkovics/fantasy-football-ai) | The [dashboard](https://fantasy-football-ai.vercel.app/performance#decision-policy) gained two outcome rates while the v1 API remained available. In the November 10, 2026 migration snapshot, all 2,624 rows matched on shared fields. [Migration and rollback](https://github.com/cbratkovics/fantasy-football-ai/blob/main/docs/adr/0035-policy-panel-migration.md) · [Trace a metric](https://fantasy-football-ai.vercel.app/data-platform#trace) |
| [NBA Stat Predictor](https://github.com/cbratkovics/nba-ai-ml) | A [scheduled MotherDuck build](https://github.com/cbratkovics/nba-ai-ml/actions/runs/46278210438) published [gold marts](https://huggingface.co/datasets/cbratkovics/nba-game-logs/resolve/c410bd32e6ffb18e8e87c4637087eb6f002d04a5/gold/_export_manifest.json) for the file-backed site. [Publication status](https://nba-ai-ml.vercel.app/#publication) tracks nightly predictions separately from weekly exports. LightGBM beat the last-10 mean on the restricted 2025–26 holdout with 10+ observed minutes and both baselines available. The baseline won on all three targets in the [broader replay](https://nba-ai-ml.vercel.app/replay). |

### Additional work

| Project | Supporting depth |
| --- | --- |
| [SQL Genius AI](https://github.com/cbratkovics/sql-genius-ai) | Inspectable SQL generation and explicit read-only execution against synthetic fixtures. |
| [AI Chat System](https://github.com/cbratkovics/chatbot-ai-system) | The static site presents recorded evaluations of semantic response reuse. The gateway runs locally. |
| [Document Intelligence](https://github.com/cbratkovics/document-intelligence-ai) | Retrieval-only BM25 and dense search with visible component ranks; curated demonstrations are not quality measurements. |

### Explore the football data platform

The football project connects Python predictions and evaluation artifacts with tested dbt/DuckDB facts and reporting marts. Its data-platform view makes the relationship between metric definitions, transformations, validation, and product output inspectable.

[Explore the data platform](https://fantasy-football-ai.vercel.app/data-platform) · [Trace a metric](https://fantasy-football-ai.vercel.app/data-platform#trace) · [Browse dbt documentation](https://cbratkovics.github.io/fantasy-football-ai/)

## Findings, recommendations, and evidence

Case studies connect the decision being addressed to a key finding, its significance, and a practical recommendation.

Measured evaluation results are distinguished from design conclusions and illustrative examples. Technical details provide the relevant implementation, validation, and limitations. Recommendations are scoped to the available evidence rather than presented as guarantees of business impact.

Independent projects link to source code and available evaluation artifacts. Reported performance should be read alongside its population, time window, baseline, model version, and evaluation procedure. Synthetic demonstrations are not operational results, and implemented capabilities are distinct from proposed improvements.

## Website implementation

This repository contains the portfolio website, built with Next.js App Router and TypeScript. The data pipelines, models, and applications presented in the portfolio live in their respective project repositories.

The website uses centralized, typed content to keep project descriptions, findings, recommendations, and evidence references consistent.

| Location | Purpose |
| --- | --- |
| [`portfolio/app/`](portfolio/app/) | Page composition, metadata, and global styles |
| [`portfolio/components/`](portfolio/components/) | Portfolio sections, case-study presentation, and navigation |
| [`portfolio/data/projects.ts`](portfolio/data/projects.ts) | Professional experience, project narratives, findings, recommendations, and evidence |
| [`portfolio/tests/`](portfolio/tests/) | Content contracts and production-server checks |
| [`portfolio/README.md`](portfolio/README.md) | Requirements, local development, repository structure, and quality commands |

See the [application documentation](portfolio/README.md) to run the site locally or review its validation workflow.

## Connect

[LinkedIn](https://www.linkedin.com/in/cbratkovics/) · [GitHub](https://github.com/cbratkovics)
