import ProjectAction from "@/components/ProjectAction";
import { decisionLabs } from "@/data/projects";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { caseStudyMetadata } from "@/components/case-study/metadata";
import EvidenceLinks, { type EvidenceLink } from "@/components/case-study/EvidenceLinks";
import Section from "@/components/case-study/Section";
import FindingBlock from "@/components/case-study/FindingBlock";

const title = "Entity Resolution: Rules vs. Calibrated Classifier | Christopher J. Bratkovics";
const description = "Python record linkage with dbt/DuckDB reporting marts reconciling MusicBrainz-to-Discogs mappings, match quality, coverage, and review queues to committed artifacts, with labelled-fold classifier evaluation.";
const path = "/projects/entity-resolution";
const artifactsUrl = "https://github.com/cbratkovics/entity-resolution/tree/f50d764359895ab3a4d9945ed2a8b37d77bd681c/artifacts"; // tag v0.1.0, the commit pinned in projects.ts citations

export const metadata: Metadata = caseStudyMetadata({ title, description, path });

const links: EvidenceLink[] = [
  { label: "Adjudicate a disagreement", href: "https://cbratkovics.github.io/entity-resolution/lab/#/adjudicate", icon: ExternalLink },
  { label: "Repository", href: "https://github.com/cbratkovics/entity-resolution", icon: Github },
  { label: "Results site", href: "https://cbratkovics.github.io/entity-resolution/", icon: ExternalLink },
  { label: "Findings", href: "https://github.com/cbratkovics/entity-resolution/blob/main/docs/FINDINGS.md", icon: ExternalLink },
  { label: "Methods card", href: "https://github.com/cbratkovics/entity-resolution/blob/main/docs/METHODS_CARD.md", icon: ExternalLink },
];

export default function EntityResolutionCaseStudy() {
  return <>
    <a href="#case-study-content" className="skip-link">Skip to case study</a>
    <div className="site-background" aria-hidden="true" />
    <header className="relative z-10 border-b border-white/10"><div className="max-w-5xl mx-auto px-4 py-5"><Link href="/#projects" className="project-link"><ArrowLeft className="w-4 h-4" aria-hidden="true" />Back to projects</Link></div></header>
    <main id="case-study-content" tabIndex={-1} className="case-study relative z-10 px-4 py-12 md:py-20">
      <article className="max-w-5xl mx-auto">
        <header className="max-w-4xl mb-14">
          <p className="text-cyan-400 text-sm font-semibold uppercase tracking-widest mb-4">Independent project | Data integration & record linkage</p>
          <h1 className="text-4xl md:text-6xl font-bold text-white">Entity Resolution: Rules vs. Calibrated Classifier</h1>
          <p className="text-xl md:text-2xl text-gray-200 leading-relaxed mt-6"><strong>Three methods, one labelled truth set. The classifier reduced review volume at the cost of missed links. I built a workflow to resolve disputed matches before export.</strong></p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <ProjectAction action={decisionLabs.entityResolution} primary />
            <p className="flex-1 min-w-[min(100%,16rem)] text-gray-200">{decisionLabs.entityResolution.prompt}</p>
          </div>
          <p className="text-cyan-300 font-semibold mt-5">Benchmark results · As of v0.1.0</p>
          <p className="text-gray-300 mt-2">Every figure on this page resolves to a <a href={artifactsUrl} target="_blank" rel="noopener noreferrer" className="text-cyan-300 underline decoration-cyan-300/40 underline-offset-4 hover:text-white">committed artifact at v0.1.0<span className="sr-only"> (opens in a new tab)</span></a>.</p>
          <div className="mt-6"><EvidenceLinks links={links} /></div>
        </header>

        <div className="case-study-prose">
          <Section title="The problem">
            <p>Linking records that describe the same entity across systems that never agreed on an identifier is a pattern I work with <Link href="/#work" className="text-cyan-300 underline decoration-cyan-300/40 underline-offset-4 hover:text-white">professionally</Link>. In that setting I could measure coverage, how many records got a match, but never accuracy, because there was no ground truth. I wanted a public version where accuracy could be measured.</p>
            <p>MusicBrainz and Discogs both catalogue albums independently, and MusicBrainz editors have linked 242,542 of its 2,324,821 album-type release groups to their Discogs masters. Those links are the labelled truth. Both datasets are CC0, so the whole thing is reproducible.</p>
            <p>Why it is hard:</p>
            <ul><li><strong>Titles</strong> differ by punctuation, edition, and language.</li><li><strong>Artist credits</strong> vary, various-artists compilations especially.</li><li><strong>One-to-many links</strong> exist in both directions: rare, but real.</li><li><strong>Most MusicBrainz records have no Discogs link at all</strong>, and an unlinked record is not evidence of a non-match.</li></ul>
          </Section>

          <Section title="How a disputed link reaches the export">
            <p>After the benchmark, I added a local review workflow. The browser checks two review histories against the same snapshot, scenario and candidate evidence. Even agreement requires an explicit ruling before a link can enter the mapping.</p>
            <p>Try a simulated disagreement. Choose a separate adjudicator alias, explain the ruling and export the approved links. Reopen the case with a reason. The link leaves the next export and the review bundle retains the history.</p>
            <p>Aliases are self-reported. The simulation demonstrates the <a className="text-cyan-300 underline" href="https://github.com/cbratkovics/entity-resolution/blob/main/docs/ADJUDICATION.md">review controls</a>. It provides no new ground truth or measured reviewer performance.</p>
          </Section>

          <Section title="What I built">
            <ul>
              <li><strong>Scope:</strong> I compared 482,514 sampled MusicBrainz album release groups with 481,860 sampled Discogs masters. The sample contains 241,752 truth pairs. Singles, EPs, and a third source are on the roadmap.</li>
              <li><strong>Blocking:</strong> five keys unioned, then a per-record cap of 200 candidates. Pair completeness 96.3% before the cap, 96.2% after; the 240 truth pairs lost to the cap are counted, not hidden.</li>
              <li><strong>One normaliser</strong> shared by every method, so no matcher gets private preprocessing.</li>
              <li><strong>Three methods:</strong> an exact-match rule, a weighted-score rules baseline (the shape of what I use at work), and one scikit-learn classifier with isotonic calibration on a separate fold.</li>
              <li><strong>Tiered decisions:</strong> auto-accept, review, reject, with the review queue split into a floor part and an ambiguity part.</li>
              <li><strong>Warehouse:</strong> a dbt bronze/silver/gold warehouse on DuckDB carrying the mapping table and its tests; only the test-fold mapping is committed.</li>
              <li><strong>Number checker in CI:</strong> every cited figure in the docs must resolve to a committed artifact key, or the build fails.</li>
            </ul>
            <p className="architecture-flow" aria-label="Pipeline">CC0 dumps <span>→</span> deterministic sample + truth audit <span>→</span> normalise <span>→</span> block (cap 200) <span>→</span> pair features <span>→</span> fit / calibrate / test folds by MusicBrainz record <span>→</span> exact, rules, and learned tiers <span>→</span> artifacts <span>→</span> dbt bronze/silver/gold <span>→</span> findings and site</p>
          </Section>

          <Section title="Three decisions that shaped it">
            <h3>Include unlinked records when measuring coverage</h3><p>The Wikidata selection required a Discogs link. That excluded the very records I needed to measure how unverified matches contribute to coverage. MusicBrainz, sampled with a 0.50 unlinked share per side, was chosen instead (ADR 0001).</p>
            <h3>Evaluate at the grain where decisions are made</h3><p>Each final decision concerns one MusicBrainz record. I kept its candidate pairs in the same fold during fitting, calibration and testing (ADR 0003). Rules thresholds were searched on fit-fold decisions; the classifier was trained on labelled pairs only and calibrated on its own fold.</p>
            <h3>Commit only what is reproducible and licensed</h3><p>First-release years come from MusicBrainz core tables because the convenient derived table ships under a non-commercial licence (ADR 0002). Only the test-fold mapping table is committed; the full mapping is a build output (ADR 0005). The full build’s ~13.8 GiB data peak does not fit a hosted runner, so CI verifies committed artifacts and the full build is owner-run.</p>
          </Section>

          <Section title="What the data said">
            <div className="space-y-6">
              <FindingBlock title="The rules baseline was the better single method" why={<p>At the tested thresholds, the classifier produced a review queue about a quarter the size of the rules queue. That came at the cost of missing more true links.</p>} recommendation={<ul><li>Keep the rules baseline as the reference method.</li><li>Switch to the classifier only if reviewer hours are the binding cost and you accept the recall you give up.</li><li>Do not compare the queues as if recall were equal.</li></ul>}><ul><li>Auto-accept precision on labelled test records was 0.9946 for rules and 0.9993 for the classifier.</li><li>Among labelled records whose true match survived blocking, recall was 0.931 for rules and 0.850 for the classifier. Using that recall, F1 was 0.962 and 0.919 respectively.</li><li>Including matches lost during blocking, overall recall was 0.897 for rules and 0.819 for the classifier.</li><li>Across the full test fold, rules queued 25,076 records and the classifier queued 6,016. That is a 76% smaller queue at different thresholds. Review time was not measured.</li></ul></FindingBlock>
              <FindingBlock title="Coverage is not accuracy" why={<p>In production matching, this is exactly the population a high match rate is built from. Without labels, a rising coverage number tells you nothing about false attribution.</p>} recommendation={<p>Report verified and unverified accepts as separate numbers, and treat the unverified share as review backlog, not as wins.</p>}><p>The rules method auto-accepted 4,501 MusicBrainz records that have no Discogs link. Those are unverified, and they appear in coverage counts only, never in precision, recall, or F1.</p></FindingBlock>
            </div>
          </Section>

          <Section title="Where the data proved the plan wrong"><ul><li><strong>Various-artists credits:</strong> the first feature version treated “Various Artists” credits as ordinary artist names and mismatched compilations. Canonicalising them to one token (ADR 0004, feature version 0.2.0) fixed it, and the earlier stages were re-run with sample membership and counts unchanged.</li><li><strong>The candidate cap has a price:</strong> the per-record cap of 200 dropped 240 truth pairs. They are counted in the blocking report rather than absorbed into “recall”.</li><li><strong>The classifier was underconfident about its top choices.</strong> I calibrated candidate pairs, then checked the highest-ranked candidate for each labelled test record with a prediction. In every populated probability bin, the observed share of correct matches exceeded the mean predicted probability.</li><li><strong>The hosted runner couldn’t hold the data:</strong> the planned full-build CI workflow was replaced by a verify-only workflow after measuring the data peak.</li></ul></Section>

          <Section title="How it was built"><p>The project was AI-assisted, using Claude Code under a written brief with phase-gated review, which means I approved or amended every phase. The repository includes the <a className="text-cyan-300 underline" href="https://github.com/cbratkovics/entity-resolution/tree/main/docs/adr">architecture decision records</a>.</p><p>Independent project on CC0 data; MIT licence; no employer code, data, or business rules.</p><p><strong>Stack:</strong> Python, SQL, scikit-learn, dbt-core, DuckDB, uv, pytest, GitHub Actions, GitHub Pages.</p><div className="mt-7"><EvidenceLinks links={links} /></div></Section>
        </div>
      </article>
    </main>
  </>;
}
