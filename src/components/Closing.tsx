import Image from "next/image";
import { siteConfig } from "@/config/site";
import { Arrow } from "./Arrow";
import { Plane, Seal } from "./Decor";
import { WhatsAppIcon } from "./WhatsAppIcon";

/** Chamada final: os dois caminhos de atendimento e um convite discreto ao Instagram. */
export function Closing() {
  const handle = siteConfig.instagramUrl.replace(/\/+$/, "").split("/").pop();
  return (
    <section id="encerramento" aria-labelledby="fim-title" className="lux-hero on-light relative overflow-hidden border-t border-abyss/10 text-abyss">
      <svg viewBox="0 0 1200 300" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-10 h-48 w-full" fill="none" aria-hidden="true">
        <path className="dash-flow" d="M-20 240 C 240 60, 520 300, 760 140 S 1100 40, 1220 90" stroke="#0749b5" strokeWidth="2" strokeDasharray="3 11" strokeLinecap="round" opacity=".35" />
      </svg>
      <Plane className="float pointer-events-none absolute right-[6%] top-14 h-10 w-10 rotate-[60deg] text-royal/70" />
      <div className="relative wrap-wide grid gap-10 pt-20 sm:pt-28 lg:grid-cols-12 lg:items-end lg:pt-32">
        <div className="lg:col-span-7 lg:pb-0">
          <p className="eyebrow text-royal">Sua próxima viagem</p>
          <h2 id="fim-title" className="lux-title mt-6 max-w-[14ch] text-[clamp(2.75rem,1.2rem+5.2vw,6rem)]">
            Seu “um dia” pode ganhar <span className="text-royal">uma data.</span>
          </h2>
          <p className="lead mt-7 max-w-[30rem] text-ink/80">
            Conte a viagem que você quer viver pelo formulário ou chame a equipe da GRG no WhatsApp.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#planejador" className="btn btn-royal !min-h-14 !px-8" data-track="final_planejar">
              Planejar minha viagem <Arrow />
            </a>
            <a
              href={siteConfig.whatsappContactUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-track="whatsapp_contato"
              data-track-local="chamada_final"
              className="btn btn-outline-dark !min-h-14"
            >
              <WhatsAppIcon className="h-5 w-5" /> Conversar no WhatsApp
            </a>
          </div>
          {handle && (
            <p className="mt-8 border-t border-abyss/10 pt-6 text-ink/70">
              Acompanhe destinos e novidades no Instagram:{" "}
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-track="instagram_click"
                data-track-local="chamada_final"
                className="inline-flex min-h-11 items-center font-semibold text-abyss underline decoration-royal underline-offset-4 hover:text-royal"
              >
                @{handle}
              </a>
            </p>
          )}
          <div className="h-12 lg:h-28" />
        </div>
        <div className="relative lg:col-span-5">
          <Seal id="seal-final" className="absolute -top-4 left-0 z-10 w-24 sm:w-28 lg:-left-6" />
          <div className="relative aspect-[1536/1024] w-full">
            <Image
              src="/images/pessoas/familia.webp"
              alt=""
              fill
              loading="lazy"
              quality={80}
              sizes="(min-width:1024px) 46vw, 100vw"
              className="fade-bottom object-contain object-bottom"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
