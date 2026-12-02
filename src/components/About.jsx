import { Briefcase, GraduationCap, Layers, User } from "lucide-react";
import { ABOUT_INFO } from "../data/portfolioData";
import { useScrollReveal } from "../hooks/useScrollReveal";
import SectionHeader from "./SectionHeader";

const HIGHLIGHT_ICONS = [GraduationCap, User, Layers, Briefcase];

export default function About() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-5 sm:px-8 ${isVisible ? "is-visible" : ""}`}
      >
        <SectionHeader
          eyebrow="About Me"
          title={ABOUT_INFO.headline}
          subtitle="A closer look at my background, engineering mindset, and what drives me as a developer."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Narrative Card */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-slate-300">
              {ABOUT_INFO.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Quick Highlights Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {ABOUT_INFO.highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
              return (
                <div
                  key={item.label}
                  className="glass-card glass-card-hover flex items-center gap-4 rounded-2xl p-4 sm:p-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/25 text-indigo-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white sm:text-base">
                      {item.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
