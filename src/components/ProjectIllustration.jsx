/**
 * Bespoke lightweight SVG UI illustrations for each project card.
 * Keeps assets crisp at any resolution with zero external image dependencies.
 */
export default function ProjectIllustration({ id }) {
  if (id === "agileflow") {
    return (
      <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="ag-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
        </defs>
        <rect width="400" height="220" fill="url(#ag-bg)" />
        {/* Kanban Columns */}
        <rect x="24" y="28" width="108" height="164" rx="10" fill="#1e293b" opacity="0.85" />
        <rect x="146" y="28" width="108" height="164" rx="10" fill="#1e293b" opacity="0.85" />
        <rect x="268" y="28" width="108" height="164" rx="10" fill="#1e293b" opacity="0.85" />
        {/* Column Headers */}
        <rect x="36" y="40" width="48" height="8" rx="4" fill="#818cf8" />
        <rect x="158" y="40" width="60" height="8" rx="4" fill="#a855f7" />
        <rect x="280" y="40" width="44" height="8" rx="4" fill="#34d399" />
        {/* Cards */}
        <rect x="34" y="60" width="88" height="42" rx="7" fill="#334155" />
        <rect x="42" y="70" width="56" height="6" rx="3" fill="#e2e8f0" />
        <rect x="42" y="83" width="32" height="5" rx="2.5" fill="#6366f1" />

        <rect x="34" y="112" width="88" height="42" rx="7" fill="#334155" />
        <rect x="42" y="122" width="64" height="6" rx="3" fill="#cbd5e1" />
        <rect x="42" y="135" width="40" height="5" rx="2.5" fill="#38bdf8" />

        <rect x="156" y="60" width="88" height="52" rx="7" fill="#334155" stroke="#8b5cf6" strokeWidth="1.5" />
        <rect x="164" y="72" width="66" height="6" rx="3" fill="#f8fafc" />
        <rect x="164" y="85" width="48" height="5" rx="2.5" fill="#94a3b8" />
        <circle cx="228" cy="96" r="6" fill="#a855f7" />

        <rect x="278" y="60" width="88" height="42" rx="7" fill="#334155" />
        <rect x="286" y="70" width="60" height="6" rx="3" fill="#e2e8f0" />
        <rect x="286" y="83" width="34" height="5" rx="2.5" fill="#34d399" />

        <rect x="278" y="112" width="88" height="42" rx="7" fill="#334155" />
        <rect x="286" y="122" width="52" height="6" rx="3" fill="#cbd5e1" />
        <rect x="286" y="135" width="38" height="5" rx="2.5" fill="#34d399" />
      </svg>
    );
  }

  if (id === "college-platform") {
    return (
      <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="cp-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0c4a6e" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
        </defs>
        <rect width="400" height="220" fill="url(#cp-bg)" />
        {/* Search Bar */}
        <rect x="44" y="28" width="312" height="34" rx="17" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.2" />
        <circle cx="66" cy="45" r="7" stroke="#38bdf8" strokeWidth="2" fill="none" />
        <line x1="71" y1="50" x2="76" y2="55" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
        <rect x="88" y="41" width="130" height="8" rx="4" fill="#94a3b8" />
        <rect x="292" y="34" width="56" height="22" rx="11" fill="#0284c7" />
        {/* College Result Cards */}
        <rect x="44" y="78" width="148" height="114" rx="12" fill="#1e293b" />
        <rect x="56" y="90" width="36" height="36" rx="8" fill="#38bdf8" opacity="0.25" />
        <path d="M74 98 L86 104 L74 110 L62 104 Z" fill="#38bdf8" />
        <rect x="102" y="94" width="76" height="7" rx="3.5" fill="#f1f5f9" />
        <rect x="102" y="108" width="52" height="5" rx="2.5" fill="#64748b" />
        <rect x="56" y="142" width="124" height="6" rx="3" fill="#475569" />
        <rect x="56" y="156" width="90" height="6" rx="3" fill="#475569" />
        <rect x="56" y="172" width="56" height="10" rx="5" fill="#0284c7" />

        <rect x="208" y="78" width="148" height="114" rx="12" fill="#1e293b" />
        <rect x="220" y="90" width="36" height="36" rx="8" fill="#818cf8" opacity="0.25" />
        <path d="M238 98 L250 104 L238 110 L226 104 Z" fill="#818cf8" />
        <rect x="266" y="94" width="76" height="7" rx="3.5" fill="#f1f5f9" />
        <rect x="266" y="108" width="52" height="5" rx="2.5" fill="#64748b" />
        <rect x="220" y="142" width="124" height="6" rx="3" fill="#475569" />
        <rect x="220" y="156" width="96" height="6" rx="3" fill="#475569" />
        <rect x="220" y="172" width="56" height="10" rx="5" fill="#6366f1" />
      </svg>
    );
  }

  if (id === "amazon-clone") {
    return (
      <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="am-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3b0764" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
        </defs>
        <rect width="400" height="220" fill="url(#am-bg)" />
        {/* Top Storefront Bar */}
        <rect x="24" y="20" width="352" height="28" rx="8" fill="#1e293b" />
        <rect x="36" y="30" width="54" height="8" rx="4" fill="#f59e0b" />
        <rect x="110" y="27" width="160" height="14" rx="7" fill="#334155" />
        <circle cx="352" cy="34" r="7" fill="#a855f7" />
        {/* Product Grid */}
        {[0, 1, 2].map((idx) => {
          const x = 24 + idx * 122;
          return (
            <g key={idx}>
              <rect x={x} y="62" width="108" height="136" rx="10" fill="#1e293b" />
              <rect x={x + 12} y="74" width="84" height="56" rx="6" fill="#334155" />
              <circle cx={x + 54} cy="102" r="16" fill="#8b5cf6" opacity="0.45" />
              <rect x={x + 12} y="142" width="70" height="7" rx="3.5" fill="#f1f5f9" />
              <rect x={x + 12} y="156" width="42" height="6" rx="3" fill="#f59e0b" />
              <rect x={x + 12} y="172" width="84" height="14" rx="7" fill="#7c3aed" />
            </g>
          );
        })}
      </svg>
    );
  }

  // AI-Powered ATS
  return (
    <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="ats-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#164e63" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>
      <rect width="400" height="220" fill="url(#ats-bg)" />
      {/* Resume Document */}
      <rect x="36" y="28" width="140" height="164" rx="12" fill="#1e293b" stroke="#22d3ee" strokeWidth="1.2" />
      <rect x="52" y="46" width="60" height="8" rx="4" fill="#e2e8f0" />
      <rect x="52" y="62" width="108" height="5" rx="2.5" fill="#64748b" />
      <rect x="52" y="84" width="90" height="6" rx="3" fill="#38bdf8" />
      <rect x="52" y="98" width="104" height="5" rx="2.5" fill="#475569" />
      <rect x="52" y="110" width="88" height="5" rx="2.5" fill="#475569" />
      <rect x="52" y="132" width="76" height="6" rx="3" fill="#a855f7" />
      <rect x="52" y="146" width="100" height="5" rx="2.5" fill="#475569" />
      <rect x="52" y="158" width="80" height="5" rx="2.5" fill="#475569" />

      {/* Match Score Panel */}
      <rect x="200" y="28" width="164" height="164" rx="12" fill="#1e293b" />
      <circle cx="282" cy="90" r="36" stroke="#334155" strokeWidth="8" fill="none" />
      <circle
        cx="282"
        cy="90"
        r="36"
        stroke="#22d3ee"
        strokeWidth="8"
        strokeDasharray="195 226"
        strokeLinecap="round"
        fill="none"
        transform="rotate(-90 282 90)"
      />
      <text
        x="282"
        y="95"
        textAnchor="middle"
        fill="#f8fafc"
        fontSize="16"
        fontWeight="bold"
        fontFamily="system-ui, sans-serif"
      >
        92%
      </text>
      <rect x="224" y="144" width="116" height="8" rx="4" fill="#34d399" opacity="0.8" />
      <rect x="236" y="162" width="92" height="6" rx="3" fill="#94a3b8" />
    </svg>
  );
}
