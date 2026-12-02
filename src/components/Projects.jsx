import { ExternalLink, FolderGit2 } from "lucide-react";
import { PROJECTS } from "../data/portfolioData";
import { useScrollReveal } from "../hooks/useScrollReveal";
import ProjectIllustration from "./ProjectIllustration";
import SectionHeader from "./SectionHeader";
import { GithubIcon } from "./SocialIcons";

export default function Projects() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-5 sm:px-8 ${isVisible ? "is-visible" : ""}`}
      >
        <SectionHeader
          eyebrow="Featured Work"
          title="Projects I&apos;ve Built"
          subtitle="A selection of full-stack and web applications demonstrating problem-solving, clean UI, and practical engineering."
        />

        <div className="grid gap-8 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="glass-card glass-card-hover group flex flex-col overflow-hidden rounded-3xl"
            >
              {/* Project Visual Header */}
              <div className="relative h-52 w-full overflow-hidden border-b border-white/10 bg-slate-950/70">
                <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                  <ProjectIllustration id={project.id} />
                </div>
                <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-slate-950/75 px-3 py-1 text-xs font-medium text-indigo-200 backdrop-blur-md">
                  <FolderGit2 className="h-3.5 w-3.5 text-indigo-400" />
                  <span>{project.subtitle}</span>
                </div>
              </div>

              {/* Project Content */}
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="text-xl font-bold text-white transition-colors group-hover:text-indigo-300">
                  {project.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400 sm:text-base">
                  {project.description}
                </p>

                {/* Tech Stack Badges */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-indigo-500/25 bg-indigo-500/10 px-2.5 py-1 font-mono text-xs font-medium text-indigo-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Action Button */}
                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:border-indigo-400/50 hover:bg-indigo-500/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                  >
                    <GithubIcon className="h-4 w-4" />
                    <span>View on GitHub</span>
                    <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
