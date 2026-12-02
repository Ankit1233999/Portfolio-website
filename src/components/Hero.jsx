import { ArrowRight, Code2, Mail, MapPin, Sparkles } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolioData";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28"
    >
      {/* Ambient Background Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-indigo-600/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-purple-600/20 blur-[130px]"
      />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Intro & CTAs */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium text-indigo-300 sm:text-sm">
            <Sparkles className="h-3.5 w-3.5 text-sky-400" />
            <span>B.Tech CSE &bull; JECRC University &bull; Class of 2027</span>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{" "}
            <span className="text-gradient">{PERSONAL_INFO.name}</span>
          </h1>

          <p className="mt-4 text-xl font-semibold text-slate-200 sm:text-2xl">
            {PERSONAL_INFO.heroSubtitle}
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {PERSONAL_INFO.heroIntro}
          </p>

          {/* Primary Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-indigo-500/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              <span>View My Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-400/50 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              <Mail className="h-4 w-4 text-indigo-400" />
              <span>Contact Me</span>
            </a>
          </div>

          {/* Social Links & Location */}
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <div className="flex items-center gap-3">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ankit Saini GitHub Profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-400/50 hover:bg-indigo-500/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ankit Saini LinkedIn Profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/50 hover:bg-sky-500/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
            </div>

            <span className="hidden h-5 w-px bg-white/15 sm:inline-block" />

            <div className="flex items-center gap-1.5 text-sm text-slate-400">
              <MapPin className="h-4 w-4 text-indigo-400" />
              <span>{PERSONAL_INFO.location}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Professional Profile Card / Placeholder */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-sm animate-float-slow">
            {/* Decorative gradient border glow */}
            <div
              aria-hidden="true"
              className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-sky-400 opacity-30 blur-lg"
            />

            <div className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-8">
              {/* Profile Photo */}
              <div className="relative mx-auto flex flex-col items-center">
                <div className="relative h-52 w-52 rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-sky-400 p-1 shadow-xl shadow-indigo-500/20 sm:h-60 sm:w-60">
                  <img
                    src={PERSONAL_INFO.profileImage}
                    alt={PERSONAL_INFO.name}
                    className="h-full w-full rounded-full object-cover object-center bg-slate-900"
                  />
                </div>

                {/* Subtle status badge */}
                <div className="mt-4 flex w-full items-center justify-between rounded-xl border border-white/10 bg-slate-950/80 px-3.5 py-2 backdrop-blur-md">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    <span className="text-xs font-medium text-slate-200">Open to Opportunities</span>
                  </div>
                  <Code2 className="h-4 w-4 text-indigo-400" />
                </div>
              </div>

              {/* Code-style quick info */}
              <div className="mt-5 rounded-2xl border border-white/10 bg-slate-950/60 p-4 font-mono text-xs text-slate-300">
                <div className="flex items-center gap-1.5 text-slate-500">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                  <span className="ml-2">developer.json</span>
                </div>
                <pre className="mt-3 overflow-x-auto leading-relaxed">
                  <code>
                    <span className="text-indigo-400">const</span>{" "}
                    <span className="text-sky-300">ankit</span> = {"{\n"}
                    {"  "}role:{" "}
                    <span className="text-emerald-300">&quot;Full-Stack Developer&quot;</span>,{"\n"}
                    {"  "}stack: [<span className="text-amber-300">&quot;React&quot;</span>,{" "}
                    <span className="text-amber-300">&quot;Node.js&quot;</span>,{" "}
                    <span className="text-amber-300">&quot;Python&quot;</span>],{"\n"}
                    {"  "}grad: <span className="text-purple-300">2027</span>
                    {"\n}"}
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
