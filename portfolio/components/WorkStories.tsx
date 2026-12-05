import { workStories as stories } from "@/data/projects";

export default function WorkStories() {
  return (
    <section id="work" className="py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-20" aria-hidden="true" />
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="mb-12 max-w-3xl">
          <p className="text-cyan-400 font-semibold tracking-wide uppercase text-sm mb-3">Selected professional work</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Decisions behind the delivery</h2>
          <p className="text-gray-300 text-lg leading-relaxed">Selected work at OUTFRONT Media across revenue reporting, inventory planning and applied data science.</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-5 items-start">
          {stories.map((story) => (
            <article id={story.id} key={story.id} className="glassmorphism rounded-xl p-6 md:p-8 scroll-target first:lg:col-span-2">
              <h3 className="text-2xl font-semibold text-white mb-2">{story.title}</h3>
              <p className="text-gray-200 leading-relaxed mt-3">{story.narrative.deliveredOutcome}</p>
              <details className="story-details mt-5">
                <summary>Implementation and validation</summary>
                <dl className="grid gap-y-4 text-sm md:text-base leading-relaxed mt-5">
                  {story.narrative.ambiguity && <div><dt>Ambiguity or source problem</dt><dd>{story.narrative.ambiguity}</dd></div>}
                  {story.narrative.contribution && <div><dt>My contribution</dt><dd>{story.narrative.contribution}</dd></div>}
                  {story.narrative.validation && <div><dt>Validation</dt><dd>{story.narrative.validation}</dd></div>}
                  <div><dt>Finding</dt><dd>{story.narrative.finding}</dd></div>
                  <div><dt>Recommendation</dt><dd>{story.narrative.recommendation}</dd></div>
                  {story.narrative.limitations && <div><dt>Limitations</dt><dd>{story.narrative.limitations}</dd></div>}
                </dl>
              </details>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
