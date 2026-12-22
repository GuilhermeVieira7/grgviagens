import { track as vercelTrack } from "@vercel/analytics";

/**
 * Eventos de conversão, sem cookies. Vão para a Vercel Analytics (eventos
 * personalizados dependem do plano da Vercel) e, se configurados em
 * src/config/site.ts, também para o Plausible ou o Umami.
 */
type Props = Record<string, string | number | boolean>;

declare global {
  interface Window {
    plausible?: (event: string, opts?: { props?: Props }) => void;
    umami?: { track: (event: string, props?: Props) => void };
  }
}

export function track(event: string, props?: Props) {
  if (typeof window === "undefined") return;
  try {
    vercelTrack(event, props);
    window.plausible?.(event, props ? { props } : undefined);
    window.umami?.track(event, props);
  } catch {
    /* analytics nunca pode quebrar o site */
  }
}
