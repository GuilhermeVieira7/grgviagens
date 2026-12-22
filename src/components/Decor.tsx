/**
 * Elementos gráficos da identidade: avião, selo giratório, seta desenhada à mão
 * e traço sublinhado. Todos são decorativos (aria-hidden).
 */

export function Plane({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.5 15.2v-1.7l-8-5V3.6a1.5 1.5 0 0 0-3 0v4.9l-8 5v1.7l8-2.5v5.1l-2 1.5v1.3l3.5-1 3.5 1v-1.3l-2-1.5v-5.1l8 2.5Z" />
    </svg>
  );
}

export function Pin({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.4" />
    </svg>
  );
}

/**
 * Selo circular com texto girando em volta de um avião. Quem usa define a posição
 * (relative ou absolute) em className. O texto é ajustado para fechar a volta.
 */
export function Seal({
  id,
  text = "AGÊNCIA CADASTRADA • GRG VIAGENS • ",
  className = "",
  tone = "light",
}: {
  id: string;
  text?: string;
  className?: string;
  tone?: "light" | "dark";
}) {
  const bg = tone === "light" ? "#06265e" : "#ffffff";
  const fg = tone === "light" ? "#ffffff" : "#06265e";
  return (
    <div className={`aspect-square ${className}`} aria-hidden="true">
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full">
        <circle cx="100" cy="100" r="98" fill={bg} />
        <circle cx="100" cy="100" r="54" fill="none" stroke="#16dfe5" strokeWidth="1.5" strokeDasharray="2 5" />
      </svg>
      <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 h-full w-full">
        <defs>
          <path id={id} d="M100 100 m-74 0 a74 74 0 1 1 148 0 a74 74 0 1 1 -148 0" />
        </defs>
        <text fill={fg} fontSize="16" fontWeight="700" style={{ fontFamily: "var(--font-figtree)" }}>
          <textPath href={`#${id}`} textLength="458" lengthAdjust="spacing">{text}</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <Plane className="h-[30%] w-[30%] rotate-45 text-lagoon" />
      </div>
    </div>
  );
}

/** Seta curva, como se fosse desenhada à caneta. */
export function ScriptArrow({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 90" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M108 10C82 2 52 10 38 32 28 48 28 64 34 80" />
      <path d="M20 66 34 82 48 66" />
    </svg>
  );
}

/** Traço sublinhado, à mão. */
export function Swoosh({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 220 30" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" aria-hidden="true">
      <path d="M6 22C70 8 140 4 214 6" />
      <path d="M30 27C90 17 150 14 196 15" opacity=".6" />
    </svg>
  );
}
