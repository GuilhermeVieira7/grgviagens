import Image from "next/image";
import { siteConfig } from "@/config/site";
import { photos } from "@/content/photos";
import { Arrow } from "./Arrow";
import { Pin, Plane, ScriptArrow, Seal } from "./Decor";
import { WhatsAppIcon } from "./WhatsAppIcon";

/**
 * Abertura institucional: fundo marfim, título enorme em dois tons de azul e uma
 * composição de viagem (viajante recortada sobre a foto em arco, rota de voo
 * tracejada, selo Cadastur e cartão de embarque). As pessoas são geradas por IA. Celular: texto primeiro, composição logo abaixo.
 */
export function Hero() {
  const main = photos["hero-noronha"];
    return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="lux-hero on-light relative isolate overflow-hidden pt-[calc(var(--header-h)+2rem)] text-abyss lg:pt-[calc(var(--header-h)+3.5rem)]"
    >
      <div className="wrap-wide grid items-center gap-12 pb-16 lg:grid-cols-12 lg:gap-10 lg:pb-24">
        {/* Texto */}
        <div className="lg:col-span-6 xl:col-span-6">
          <p className="rise eyebrow text-royal">
            <span className="h-px w-8 bg-royal" aria-hidden="true" />
            Agência de viagens e turismo
          </p>
          <h1
            id="hero-title"
            className="rise lux-title mt-6 text-[clamp(3.25rem,1.6rem+7.2vw,7.25rem)]"
            style={{ ["--d" as string]: ".08s" }}
          >
            <span className="block text-royal">Viaje mais.</span>
            <span className="block">Preocupe-se menos.</span>
          </h1>
          <p className="rise lead mt-7 max-w-[32rem] text-ink/80" style={{ ["--d" as string]: ".16s" }}>
            Passagens, hospedagens e pacotes personalizados. A GRG cuida de cada detalhe do planejamento para você
            só pensar em aproveitar.
          </p>

          <div className="rise mt-9" style={{ ["--d" as string]: ".24s" }}>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                id="hero-cta"
                href="#planejador"
                data-track="hero_planejar"
                className="btn btn-royal !min-h-14 !px-8 text-[1.0625rem] shadow-[0_18px_36px_-16px_rgb(7_73_181/0.7)]"
              >
                Planejar minha viagem <Arrow />
              </a>
              <a
                href={siteConfig.whatsappContactUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-track="whatsapp_contato"
                data-track-local="abertura"
                className="btn btn-outline-dark !min-h-14"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Conversar no WhatsApp
              </a>
            </div>
            <div className="mt-2 flex items-start gap-2 pl-4 text-royal" aria-hidden="true">
              <ScriptArrow className="h-12 w-14 flex-none -scale-y-100" />
              <span className="font-script mt-6 -rotate-3 text-[1.75rem] sm:text-[2rem]">Relaxa, a gente cuida disso</span>
            </div>
          </div>

          <ul className="rise mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-abyss/10 pt-6 text-[0.9375rem] font-semibold text-abyss/80" style={{ ["--d" as string]: ".32s" }}>
            {["Agência cadastrada no Cadastur", "Atendimento humano", "Nacionais e internacionais"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-lagoon text-[0.7rem] text-abyss" aria-hidden="true">
                  ✓
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Composição */}
        <div className="relative mx-auto w-full max-w-[34rem] lg:col-span-6 lg:max-w-none" aria-hidden="true">
          <div className="relative aspect-[1/1.05] w-full sm:aspect-[1/0.95] lg:aspect-[1/1.02]">
            {/* rota de voo */}
            <svg viewBox="0 0 500 500" className="absolute inset-0 z-20 h-full w-full overflow-visible" fill="none">
              <path
                className="dash-flow"
                d="M70 150 C 120 40, 260 10, 330 70 S 470 40, 492 -6"
                stroke="#0749b5"
                strokeWidth="2.2"
                strokeDasharray="3 10"
                strokeLinecap="round"
                opacity=".55"
              />
            </svg>
            <Plane className="float absolute right-[3%] top-[-4%] z-20 h-9 w-9 rotate-[38deg] text-royal sm:h-11 sm:w-11" />
            <Pin className="absolute left-[50%] top-[2%] z-20 h-7 w-7 text-royal/70" />

            {/* foto em arco */}
            <div className="absolute right-[4%] top-[6%] z-0 h-[78%] w-[62%] overflow-hidden rounded-b-[2rem] rounded-t-[999px] bg-mist shadow-[0_40px_80px_-40px_rgb(6_38_94/0.65)]">
              <Image
                src={main.src}
                alt=""
                fill
                loading="eager"
                fetchPriority="high"
                quality={80}
                sizes="(min-width:1024px) 34vw, 66vw"
                className="object-cover"
                style={{ objectPosition: "36% 50%" }}
              />
            </div>

            {/* viajante recortada, por cima da foto (como nas peças de campanha) */}
            <div className="absolute bottom-0 right-[-6%] z-10 h-[104%] w-[88%]">
              <Image
                src="/images/pessoas/viajante.webp"
                alt=""
                fill
                loading="eager"
                quality={80}
                sizes="(min-width:1024px) 42vw, 88vw"
                className="fade-bottom object-contain object-bottom drop-shadow-[0_30px_40px_rgb(6_38_94/0.25)]"
              />
            </div>

            {/* selo */}
            <Seal id="seal-hero" className="absolute left-[4%] top-[8%] z-10 w-[25%]" />

            {/* cartão de embarque */}
            <div className="ticket float-slow absolute bottom-[4%] left-0 z-30 w-[58%] max-w-[18rem] p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <p className="text-[0.625rem] font-extrabold uppercase tracking-[0.2em] text-royal sm:text-[0.6875rem]">Cartão de embarque</p>
                <span className="rounded-full bg-abyss px-2 py-0.5 text-[0.625rem] font-bold tracking-wider text-white">GRG</span>
              </div>
              <div className="mt-3 flex items-end justify-between gap-2">
                <div>
                  <p className="display text-[1.75rem] leading-none sm:text-[2.125rem]">CKS</p>
                  <p className="mt-1 text-[0.6875rem] text-ink/60">Carajás</p>
                </div>
                <div className="mb-3 flex flex-1 items-center gap-1 text-royal">
                  <span className="h-px flex-1 border-t-2 border-dotted border-royal/40" />
                  <Plane className="h-4 w-4 rotate-90" />
                  <span className="h-px flex-1 border-t-2 border-dotted border-royal/40" />
                </div>
                <div className="text-right">
                  <p className="display text-[1.75rem] leading-none text-royal sm:text-[2.125rem]">???</p>
                  <p className="mt-1 text-[0.6875rem] text-ink/60">Você escolhe</p>
                </div>
              </div>
              <div className="ticket-cut mt-4 grid grid-cols-2 gap-2 pt-3 text-[0.6875rem]" style={{ ["--notch" as string]: "transparent" }}>
                <div>
                  <p className="font-bold uppercase tracking-wider text-ink/50">Passageiro</p>
                  <p className="font-bold text-abyss">Você</p>
                </div>
                <div>
                  <p className="font-bold uppercase tracking-wider text-ink/50">Classe</p>
                  <p className="font-bold text-abyss">Sob medida</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
