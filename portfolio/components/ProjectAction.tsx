import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { Project } from "@/data/projects";

export default function ProjectAction({ action, primary = false }: { action: NonNullable<Project["primaryAction"]>; primary?: boolean }) {
  const internal = action.url.startsWith("/");
  const className = primary
    ? "inline-flex items-center gap-2 px-4 py-3 text-sm rounded-lg bg-gradient-to-r from-blue-700 to-purple-700 text-white font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
    : "project-link py-2";
  const contents = <>{internal ? <ArrowRight className="w-4 h-4" aria-hidden="true" /> : <ExternalLink className="w-4 h-4" aria-hidden="true" />}{action.label}</>;
  return internal ? <Link href={action.url} className={className}>{contents}</Link> : <a href={action.url} target="_blank" rel="noopener noreferrer" className={className}>{contents}<span className="sr-only"> (opens in a new tab)</span></a>;
}
