import { benefits } from "@/content/text";

const icons = [
  // cotação sob medida
  <path key="a" d="M4 6h16M4 12h10M4 18h7m9-4-4 4-2-2" />,
  // atendimento
  <path key="b" d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12ZM9 11h.01M12 11h.01M15 11h.01" />,
  // embarque
  <path key="c" d="M3 18h18M5 14l3.5-1 4-6 2 .5-1.6 4.5 4.6-1.4a1.6 1.6 0 0 1 .9 3L9 17l-4-3Z" />,
];

/** Três benefícios concretos em cartões claros, logo depois da faixa de destinos. */
export function Benefits() {
  return (
    <section aria-label="Por que pedir sua cotação à GRG" className="bg-white py-14 sm:py-20">
      <ul className="wrap-wide grid gap-4 md:grid-cols-3 md:gap-6">
        {benefits.map((b, i) => (
          <li
            key={b.title}
            className="group flex gap-5 rounded-[1.5rem] border border-mist bg-ivory p-6 transition-shadow duration-300 hover:shadow-[0_30px_60px_-36px_rgb(6_38_94/0.55)] sm:p-8 md:flex-col"
          >
            <span className="flex h-14 w-14 flex-none items-center justify-center rounded-2xl bg-abyss text-lagoon transition-colors duration-300 group-hover:bg-royal group-hover:text-white" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                {icons[i % icons.length]}
              </svg>
            </span>
            <div>
              <h2 className="display text-[1.5rem] leading-tight tracking-[-0.02em] text-abyss">{b.title}</h2>
              <p className="mt-2 text-[1rem] leading-relaxed text-ink/75">{b.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
