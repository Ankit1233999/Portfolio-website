import { Award, Cloud, Code, ExternalLink, Trophy } from "lucide-react";
import { ACHIEVEMENTS } from "../data/portfolioData";
import { useScrollReveal } from "../hooks/useScrollReveal";
import SectionHeader from "./SectionHeader";

const BADGE_ICONS = [Cloud, Code, Trophy];

export default function Achievements() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="achievements" className="relative py-20 sm:py-24">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-5 sm:px-8 ${isVisible ? "is-visible" : ""}`}
      >
        <SectionHeader
          eyebrow="Recognition"
          title="Achievements &amp; Certifications"
          subtitle="Verified certifications and collaborative engineering milestones."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = BADGE_ICONS[idx % BADGE_ICONS.length] || Award;
            const CardWrapper = item.certificateUrl ? "a" : "article";
            const linkProps = item.certificateUrl
              ? {
                  href: item.certificateUrl,
                  target: "_blank",
                  rel: "noopener noreferrer",
                }
              : {};

            return (
              <CardWrapper
                key={item.title}
                {...linkProps}
                className={`glass-card glass-card-hover flex flex-col rounded-3xl p-6 ${
                  item.certificateUrl
                    ? "cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                    : ""
                }`}
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-sky-500/20 border border-indigo-500/25 text-indigo-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1 text-xs font-semibold text-purple-300">
                    {item.type}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-indigo-300">
                  {item.issuer}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>

                {item.certificateUrl && (
                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-300">
                    <span>View Certificate</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </div>
                )}
              </CardWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}
