import Image from "next/image";
import Link from "next/link";
import { footerLinks, siteConfig } from "@/config/site";
import { showcase } from "@/content/offers";
import { destinations, photoLabels } from "@/content/places";
import { photos, type PhotoKey } from "@/content/photos";
import { guides } from "@/content/guides";
import { formatPhone } from "@/lib/format";
import { contactHref } from "@/lib/whatsapp";
import { Year } from "./Year";

/** Créditos só das fotos publicadas: abertura, vitrine e páginas de destino. */
const creditKeys = Array.from(
  new Set<PhotoKey>(["hero-noronha", "gal-santorini", "gal-maldivas", ...showcase.map((s) => s.photo), ...destinations.map((d) => d.photo)]),
);

export function Footer() {
  const wa = contactHref();
  return (
    <footer className="on-dark bg-deep text-white">
      <div className="wrap-wide grid gap-12 py-16 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-5">
          <Image
            src="/brand/logo-256.png"
            alt="Logo da GRG Viagens"
            width={96}
            height={96}
            loading="lazy"
            className="h-20 w-20"
          />
          <p className="display mt-5 text-2xl">{siteConfig.name}</p>
          <p className="mt-2 max-w-[22rem] text-white/75">
            Passagens, hospedagens e experiências para uma viagem do seu jeito.
          </p>
          <ul className="mt-5 space-y-1">
            {wa && (
              <li>
                <a href={wa} target="_blank" rel="noopener noreferrer" data-track="whatsapp_contato" data-track-local="rodape" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-lagoon">
                  WhatsApp: {formatPhone(siteConfig.whatsappNumber)}
                </a>
              </li>
            )}
            {siteConfig.instagramUrl && (
              <li>
                <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" data-track="instagram_click" data-track-local="rodape" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-lagoon">
                  Instagram: @{siteConfig.instagramUrl.replace(/\/+$/, "").split("/").pop()}
                </a>
              </li>
            )}
          </ul>
          {(siteConfig.cnpj || siteConfig.cadastur || siteConfig.legalName) && (
            <dl className="mt-6 grid max-w-[24rem] gap-1.5 border-t border-white/15 pt-5 text-sm text-white/70">
              {siteConfig.legalName && (
                <div className="flex flex-wrap gap-x-2">
                  <dt className="font-semibold text-white/85">Razão social</dt>
                  <dd>{siteConfig.legalName}</dd>
                </div>
              )}
              {siteConfig.cnpj && (
                <div className="flex flex-wrap gap-x-2">
                  <dt className="font-semibold text-white/85">CNPJ</dt>
                  <dd>{siteConfig.cnpj}</dd>
                </div>
              )}
              {siteConfig.cadastur && (
                <div className="flex flex-wrap gap-x-2">
                  <dt className="font-semibold text-white/85">Cadastur</dt>
                  <dd>{siteConfig.cadastur}</dd>
                </div>
              )}
            </dl>
          )}
        </div>

        <nav aria-label="Rodapé" className="lg:col-span-4 lg:col-start-7">
          <p className="eyebrow text-lagoon">Navegue</p>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-1 lg:grid-cols-1">
            {footerLinks.map((l) => (
              <li key={l.href}>
                <Link prefetch={false}
                  href={l.href}
                  className="inline-flex min-h-11 items-center text-white/90 underline-offset-4 hover:text-lagoon hover:underline"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="eyebrow mt-8 text-lagoon">Guias de viagem</p>
          <ul className="mt-4 space-y-1">
            {guides.filter((g) => g.featured).map((g) => (
              <li key={g.slug}>
                <Link prefetch={false}
                  href={`/dicas/${g.slug}`}
                  className="inline-flex min-h-11 items-center text-white/90 underline-offset-4 hover:text-lagoon hover:underline"
                >
                  {g.title.replace(/\.$/, "")}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <details className="group lg:col-span-12">
          <summary className="flex min-h-11 cursor-pointer list-none items-center gap-3 text-white/85 hover:text-lagoon">
            <span className="eyebrow text-lagoon">Créditos das fotografias</span>
            <span className="text-sm text-white/60 group-open:hidden">(ver lista)</span>
          </summary>
          <p className="mt-3 max-w-[46rem] text-sm text-white/70">
            Fotografias reais dos destinos, publicadas sob licenças Creative Commons ou em
            domínio público, via Wikimedia Commons. As imagens não mostram clientes nem a equipe da GRG.
          </p>
          <ul className="mt-4 grid gap-x-8 gap-y-2 text-sm leading-relaxed text-white/75 sm:grid-cols-2 lg:grid-cols-3">
            {creditKeys.map((k) => {
              const c = photos[k].credit;
              return (
                <li key={k}>
                  {photoLabels[k]}:{" "}
                  <a href={c.source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-lagoon">
                    {c.author}
                  </a>
                  ,{" "}
                  <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-lagoon">
                    {c.license}
                  </a>
                  .
                </li>
              );
            })}
          </ul>
        </details>
      </div>

      <div className="border-t border-white/15">
        <p className="wrap-wide max-w-[64rem] py-8 text-sm leading-relaxed text-white/65">
          A GRG Viagens atende Parauapebas, a região de Carajás e viajantes de outras cidades, com planejamento de viagens
          nacionais e internacionais: passagens, hospedagem, pacotes, passeios, locação de veículos e assessoria para
          passaporte.
        </p>
      </div>
      <div className="border-t border-white/15">
        <div className="wrap-wide flex flex-col gap-x-8 gap-y-1 py-5 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <Year /> {siteConfig.name}. Todos os direitos reservados.
          </p>
          <Link
            prefetch={false}
            href="/privacidade"
            className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-lagoon"
          >
            Política de privacidade
          </Link>
        </div>
      </div>

      {/* Assinatura: a mesma faixa que fecha as peças da marca */}
      <div className="on-light bg-ivory text-abyss">
        <div className="stripe" aria-hidden="true" />
        <div className="wrap-wide flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
          {siteConfig.instagramUrl && (
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-track="instagram_click"
              data-track-local="assinatura"
              className="inline-flex min-h-11 items-center gap-2.5 font-semibold hover:text-royal"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-royal text-white" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </span>
              @{siteConfig.instagramUrl.replace(/\/+$/, "").split("/").pop()}
            </a>
          )}
          <a href={siteConfig.siteUrl} className="inline-flex min-h-11 items-center font-semibold tracking-wide hover:text-royal">
            {siteConfig.siteUrl.replace(/^https?:\/\//, "www.").replace(/^www\.www\./, "www.")}
          </a>
        </div>
      </div>
    </footer>
  );
}
