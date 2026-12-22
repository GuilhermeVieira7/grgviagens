"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { navLinks } from "@/config/site";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { contactHref } from "@/lib/whatsapp";

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback((returnFocus = true) => {
    document.body.style.overflow = "";
    setOpen(false);
    if (returnFocus) toggleRef.current?.focus();
  }, []);

  const openMenu = () => {
    document.body.style.overflow = "hidden";
    setOpen(true);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Foco no botão de fechar ao abrir; fecha com Escape; mantém o foco dentro do painel
  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const onResize = () => {
      if (window.matchMedia("(min-width: 1024px)").matches) closeMenu(false);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open, closeMenu]);

  useEffect(() => () => {
    document.body.style.overflow = "";
  }, []);

  return (
    <>
      <header
        className={`on-light fixed inset-x-0 top-0 z-40 h-[var(--header-h)] text-abyss transition-[background-color,box-shadow] duration-300 ${
          scrolled || pathname !== "/"
            ? "bg-ivory/90 shadow-[0_1px_0_rgb(6_38_94/0.08),0_12px_30px_-24px_rgb(6_38_94/0.4)] backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="wrap-wide flex h-full items-center justify-between">
          <Link prefetch={false} href="/" className="flex flex-none items-center gap-3 rounded-full" aria-label="GRG Viagens, agência de viagens: voltar ao início">
            <Image
              src="/brand/logo-256.png"
              alt=""
              width={56}
              height={56}
              className="h-11 w-11 md:h-12 md:w-12"
              loading="eager"
            />
            <span className="leading-none" aria-hidden="true">
              <span className="display block text-[1.25rem] tracking-[-0.03em] md:text-[1.375rem]">GRG Viagens</span>
              <span className="mt-1 block text-[0.625rem] font-bold uppercase tracking-[0.22em] text-royal">Agência de turismo</span>
            </span>
          </Link>

          <nav aria-label="Principal" className="hidden items-center gap-5 pl-6 lg:flex xl:gap-9">
            {navLinks.map((l) => (
              <Link prefetch={false}
                key={l.href}
                href={l.href}
                className="inline-flex min-h-11 items-center text-base font-semibold text-abyss/80 underline-offset-8 transition-colors hover:text-royal hover:underline"
              >
                {l.label}
              </Link>
            ))}
            <a
              href={contactHref()}
              target="_blank"
              rel="noopener noreferrer"
              data-track="whatsapp_contato"
              data-track-local="cabecalho"
              className="inline-flex min-h-11 items-center gap-2 border-l border-abyss/15 pl-5 xl:pl-7 text-base font-semibold text-abyss hover:text-royal"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span className="max-xl:sr-only">WhatsApp</span>
            </a>
            <Link prefetch={false} href="/#planejador" data-track="header_planejar" className="btn btn-royal !min-h-11 !px-5 !py-2">
              Planejar minha viagem
            </Link>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            className="-mr-2 flex h-12 w-12 items-center justify-center rounded-full lg:hidden"
            aria-label="Abrir menu"
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={openMenu}
          >
            <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <path d="M4 8h18M4 13h18M4 18h18" />
            </svg>
          </button>
        </div>
      </header>

      {open && (
        <div
          id="menu-mobile"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu principal"
          className="on-dark fixed inset-0 z-50 flex flex-col bg-abyss text-white lg:hidden"
        >
          <div className="wrap-wide flex h-[var(--header-h)] flex-none items-center justify-between">
            <Link prefetch={false} href="/" onClick={() => closeMenu(false)} aria-label="GRG Viagens, voltar ao início">
              <Image src="/brand/logo-256.png" alt="" width={48} height={48} className="h-12 w-12" />
            </Link>
            <button
              ref={closeRef}
              type="button"
              className="-mr-2 flex h-12 w-12 items-center justify-center rounded-full"
              aria-label="Fechar menu"
              onClick={() => closeMenu()}
            >
              <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <path d="M5 5l16 16M21 5 5 21" />
              </svg>
            </button>
          </div>

          <nav aria-label="Menu" className="wrap-wide flex flex-1 flex-col justify-center gap-1 pb-6">
            {navLinks.map((l) => (
              <Link prefetch={false}
                key={l.href}
                href={l.href}
                onClick={() => closeMenu(false)}
                className="display border-b border-white/15 py-4 text-[2.25rem] transition-colors hover:text-lagoon"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="wrap-wide grid flex-none gap-3 pb-[max(2rem,env(safe-area-inset-bottom))]">
            <Link prefetch={false} href="/#planejador" onClick={() => closeMenu(false)} data-track="header_planejar" className="btn btn-lagoon w-full">
              Planejar minha viagem
            </Link>
            <a
              href={contactHref()}
              target="_blank"
              rel="noopener noreferrer"
              data-track="whatsapp_contato"
              data-track-local="menu"
              className="btn btn-outline-light w-full"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Conversar no WhatsApp
            </a>
          </div>
        </div>
      )}
    </>
  );
}
