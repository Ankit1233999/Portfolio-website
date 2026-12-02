import { Award, Calendar, GraduationCap, MapPin } from "lucide-react";
import { EDUCATION } from "../data/portfolioData";
import { useScrollReveal } from "../hooks/useScrollReveal";
import SectionHeader from "./SectionHeader";

export default function Education() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-5 sm:px-8 ${isVisible ? "is-visible" : ""}`}
      >
        <SectionHeader
          eyebrow="Education"
          title="Academic Background"
          subtitle="Building a strong foundation in computer science engineering and software principles."
        />

        <div className="grid gap-6">
          {EDUCATION.map((edu) => (
            <article
              key={edu.degree}
              className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white sm:text-2xl">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-indigo-300 sm:text-base">
                      <MapPin className="h-4 w-4 shrink-0" />
                      <span>{edu.institution}</span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-200 sm:text-sm">
                    <Calendar className="h-3.5 w-3.5 text-indigo-400" />
                    {edu.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/35 bg-indigo-500/15 px-4 py-1.5 text-xs font-semibold text-indigo-200 sm:text-sm">
                    <Award className="h-3.5 w-3.5 text-sky-400" />
                    {edu.scoreLabel}: {edu.scoreValue}
                  </span>
                </div>
              </div>

              {edu.details && (
                <p className="mt-5 border-t border-white/10 pt-5 text-sm leading-relaxed text-slate-400 sm:text-base">
                  {edu.details}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
