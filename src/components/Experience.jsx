import { Briefcase, Calendar, CheckCircle2, ExternalLink, FileBadge2, MapPin } from "lucide-react";
import { EXPERIENCE } from "../data/portfolioData";
import { useScrollReveal } from "../hooks/useScrollReveal";
import SectionHeader from "./SectionHeader";

export default function Experience() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="experience" className="relative py-20 sm:py-24">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-5 sm:px-8 ${isVisible ? "is-visible" : ""}`}
      >
        <SectionHeader
          eyebrow="Experience"
          title="Work &amp; Leadership"
          subtitle="Hands-on industry experience building responsive web applications and leading team workflows."
        />

        <div className="relative space-y-6 before:absolute before:top-4 before:bottom-4 before:left-5 before:hidden before:w-px before:bg-gradient-to-b before:from-indigo-500 before:via-purple-500 before:to-transparent sm:before:block">
          {EXPERIENCE.map((item) => (
            <article
              key={`${item.company}-${item.position}`}
              className="glass-card glass-card-hover relative rounded-3xl p-6 sm:ml-12 sm:p-8"
            >
              {/* Timeline Dot */}
              <div
                aria-hidden="true"
                className="absolute top-8 -left-[3.35rem] hidden h-5 w-5 items-center justify-center rounded-full border-2 border-indigo-400 bg-[#050816] sm:flex"
              >
                <span className="h-2 w-2 rounded-full bg-indigo-400" />
              </div>

              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-300">
                    <Briefcase className="h-4 w-4" />
                    <span>{item.company}</span>
                  </div>
                  <h3 className="mt-1.5 text-xl font-bold text-white sm:text-2xl">
                    {item.position}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs font-medium sm:text-sm">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-emerald-300">
                    <Calendar className="h-3.5 w-3.5" />
                    {item.duration}
                  </span>
                  {item.location && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-slate-300">
                      <MapPin className="h-3.5 w-3.5 text-indigo-400" />
                      {item.location}
                    </span>
                  )}
                </div>
              </div>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {item.responsibilities.map((task, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl border border-white/5 bg-white/[0.02] p-3.5 text-sm text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
                    <span>{task}</span>
                  </li>
                ))}
              </ul>

              {item.certificateUrl && (
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                  {item.certificateId && (
                    <span className="font-mono text-xs text-slate-400">
                      Certificate ID: {item.certificateId}
                    </span>
                  )}
                  <a
                    href={item.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-indigo-400/35 bg-indigo-500/15 px-4 py-2 text-sm font-semibold text-indigo-200 transition hover:border-indigo-400/60 hover:bg-indigo-500/25 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                  >
                    <FileBadge2 className="h-4 w-4 text-indigo-300" />
                    <span>View Internship Certificate</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
