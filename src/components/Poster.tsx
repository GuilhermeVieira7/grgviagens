import Image from "next/image";
import { siteConfig } from "@/config/site";
import { Arrow } from "./Arrow";
import { Plane, Swoosh } from "./Decor";
import { WhatsAppIcon } from "./WhatsAppIcon";

/**
 * Pôster em azul royal, no espírito das peças de campanha: pergunta grande,
 * casal recortado (gerado por IA) com órbita tracejada, recado à mão e um cartão branco com os
 * dois caminhos de atendimento.
 */
export function Poster() {
  return (
    <section aria-labelledby="poster-title" className="poster grain on-dark relative overflow-hidden text-white">
      <div className="wrap-wide relative pt-20 pb-12 text-center sm:pt-24 lg:pt-28 lg:pb-0">
        <h2 id="poster-title" className="lux-title mx-auto max-w-[16ch] text-[clamp(2.5rem,1.2rem+5.4vw,5.5rem)]">
          Cansado de planejar viagem sozinho?
        </h2>
        <p className="lead mx-auto mt-5 max-w-[36rem] text-white/85">
          Deixe os detalhes com quem entende do assunto e foque no que importa: criar memórias.
        </p>

        <div className="relative mx-auto mt-12 grid max-w-[68rem] items-center gap-10 lg:mt-14 lg:grid-cols-[1fr_auto_1fr] lg:items-end lg:gap-6">
          {/* recado à mão */}
          <div className="order-2 lg:order-1 lg:mb-40 lg:justify-self-start lg:text-left" aria-hidden="true">
            <p className="font-script -rotate-6 text-[2.5rem] leading-[0.95] sm:text-[3rem]">
              Relaxa,
              <br />a gente cuida disso
            </p>
            <Swoosh className="mx-auto mt-2 h-6 w-52 -rotate-6 text-lagoon lg:mx-0" />
          </div>

          {/* casal recortado com órbita tracejada atrás */}
          <div className="relative order-1 mx-auto aspect-[1122/1402] w-[min(84vw,26rem)] lg:order-2" aria-hidden="true">
            <div className="absolute left-1/2 top-[8%] aspect-square w-[92%] -translate-x-1/2 rounded-full bg-white/10 ring-1 ring-white/25" />
            <svg viewBox="0 0 200 200" className="spin-slow absolute left-1/2 top-[2%] aspect-square w-[108%] -translate-x-1/2" fill="none">
              <circle cx="100" cy="100" r="96" stroke="#16dfe5" strokeWidth=".9" strokeDasharray="1.5 5" />
            </svg>
            <Plane className="float absolute -right-[2%] top-[4%] z-10 h-10 w-10 rotate-[40deg] text-lagoon" />
            <Image
              src="/images/pessoas/casal.webp"
              alt=""
              fill
              loading="lazy"
              quality={80}
              sizes="(min-width:1024px) 416px, 84vw"
              className="fade-bottom object-contain object-bottom"
            />
          </div>

          {/* cartão de ação */}
          <div className="order-3 mx-auto w-full max-w-[22rem] rounded-2xl bg-white p-5 text-left text-abyss shadow-[0_30px_60px_-28px_rgb(2_12_40/0.7)] lg:mb-32 lg:justify-self-end">
            <p className="text-[0.9375rem] font-bold">Comece agora, sem compromisso:</p>
            <div className="mt-4 grid gap-2.5">
              <a href="#planejador" data-track="poster_planejar" className="btn btn-royal w-full !min-h-12">
                Planejar minha viagem <Arrow />
              </a>
              <a
                href={siteConfig.whatsappContactUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-track="whatsapp_contato"
                data-track-local="poster"
                className="btn w-full !min-h-12 bg-abyss text-white hover:bg-deep"
              >
                <WhatsAppIcon className="h-5 w-5" /> Falar no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
