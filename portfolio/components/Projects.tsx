import ProjectAction from "./ProjectAction";
import { ExternalLink, Github } from "lucide-react";
import { projects, type Project } from "@/data/projects";

function ProjectCard({ project, flagship = false }: { project: Project; flagship?: boolean }) {
  const actions = !project.proof?.lead
    ? [project.primaryAction, project.secondaryAction, project.proof]
    : [project.proof, project.primaryAction, project.secondaryAction];
  const { narrative } = project;
  return (
    <article id={project.id} className={`glassmorphism scroll-target rounded-xl p-5 md:p-7 flex flex-col ${flagship ? "ring-1 ring-cyan-400/50" : ""}`}>
      {project.focus && <p className="text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-3">
        {flagship && <span className="block mb-1 text-white">Flagship evidence</span>}{project.focus}
      </p>}
      <h3 className="text-xl md:text-2xl font-bold text-white">{project.title}</h3>
      <p className="text-gray-200 leading-relaxed mt-3">{project.summary}</p>
      {project.featured && (
        <div className="my-4 space-y-3 border-l-2 border-cyan-400/50 pl-4">
          <p className="text-gray-100">{project.narrative.finding}</p>
          <p className="text-gray-200"><span className="block text-purple-300 font-semibold text-sm">Recommendation</span>{project.narrative.recommendation}</p>
        </div>
      )}
      <div className="mt-auto">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-3">
          {actions.map((action, index) => action && (
            <ProjectAction key={action.url} action={action} primary={index === 0} />
          ))}
          {!project.primaryAction && project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="project-link"><ExternalLink className="w-4 h-4" aria-hidden="true" />{project.liveLabel ?? "Demo"}</a>}
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="project-link"><Github className="w-4 h-4" aria-hidden="true" />Source code</a>
        </div>
        <details className="story-details mt-4 pt-3 border-t border-white/10">
          <summary>Validation, sources and limitations</summary>
          <div className="mt-4 space-y-3 text-sm text-gray-300 leading-relaxed">
            {!project.featured && <><p>{narrative.finding}</p><p>{narrative.recommendation}</p></>}
            <p>{narrative.whyItMatters}</p>
            <p>{project.detail}</p>
            {narrative.validation && <p>{narrative.validation}</p>}
            {narrative.limitations && <p>{narrative.limitations}</p>}
            <p className="text-white">{project.inspect}</p>
            <p>{project.tech.join(" · ")}</p>
            {project.evidence && <div className="flex flex-wrap gap-x-4 gap-y-3">
              {project.evidence.map(item => <a key={item.url} href={item.url} target="_blank" rel="noopener noreferrer" className="project-link"><ExternalLink className="w-4 h-4" aria-hidden="true" />{item.label}</a>)}
            </div>}
          </div>
        </details>
      </div>
    </article>
  );
}

export default function Projects() {
  const featured = projects.filter((project) => project.featured);
  const additional = projects.filter((project) => !project.featured);
  return (
    <section id="projects" className="py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-30" aria-hidden="true" />
      <div className="max-w-7xl mx-auto relative z-10">
        <h2 className="text-center text-4xl md:text-5xl font-bold gradient-text mb-10">Independent Technical Projects</h2>
        <div className="grid lg:grid-cols-2 gap-6 items-start">
          {featured.map((project, index) => <ProjectCard key={project.id} project={project} flagship={index === 0} />)}
        </div>
        <div className="mt-12 border-t border-white/10 pt-10">
          <h3 className="text-2xl font-semibold text-white mb-6">Additional work</h3>
          <div className="grid lg:grid-cols-3 gap-6 items-start">{additional.map((project) => <ProjectCard key={project.id} project={project} />)}</div>
        </div>
      </div>
    </section>
  );
}
