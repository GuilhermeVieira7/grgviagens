import { Plane } from "./Decor";

const places = [
  "Fernando de Noronha",
  "Paris",
  "Lisboa",
  "Cancún",
  "Gramado",
  "Maceió",
  "Buenos Aires",
  "Santorini",
  "Maldivas",
  "Dubai",
  "Rio de Janeiro",
  "Machu Picchu",
  "Nova York",
  "Roma",
];

/** Faixa azul-marinho com destinos passando devagar. Sem movimento: fica parada. */
export function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="flex flex-none items-center" aria-hidden={hidden || undefined}>
      {places.map((p) => (
        <li key={p} className="flex items-center">
          <span className="display whitespace-nowrap px-6 text-[clamp(1.375rem,2.4vw,2rem)] tracking-[-0.02em] sm:px-8">{p}</span>
          <Plane className="h-5 w-5 rotate-90 text-lagoon" />
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Alguns destinos atendidos pela GRG" className="on-dark grain bg-abyss py-6 text-white sm:py-8">
      <div className="marquee">
        <div className="marquee-track">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  );
}
