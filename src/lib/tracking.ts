import { siteConfig } from "../config/site";

/**
 * Tracking (Meta Pixel) + captura de UTMs.
 *
 * - Nenhum ID fictício: o Pixel só é carregado quando siteConfig.pixel.id
 *   estiver preenchido com o ID real.
 * - O evento Purchase NÃO é disparado nesta página: ele só pode ocorrer
 *   após confirmação real da compra (página de obrigado / webhook da
 *   plataforma). Há uma função pronta para usar nesse contexto.
 */

type FbqFn = {
  (...args: unknown[]): void;
  push?: unknown;
  loaded?: boolean;
  version?: string;
  queue?: unknown[];
  callMethod?: (...args: unknown[]) => void;
};

declare global {
  interface Window {
    fbq?: FbqFn;
    _fbq?: FbqFn;
  }
}

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "utm_id",
  "fbclid",
] as const;

const STORAGE_KEY = "pg01_traffic_params";

type TrafficParams = Partial<Record<(typeof UTM_KEYS)[number], string>>;

/** Lê parâmetros da URL atual e persiste em sessionStorage. */
export function captureTrafficParams(): void {
  const search = new URLSearchParams(window.location.search);
  const found: TrafficParams = {};
  for (const key of UTM_KEYS) {
    const value = search.get(key);
    if (value) found[key] = value;
  }
  if (Object.keys(found).length > 0) {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(found));
  }
}

/** Retorna os parâmetros capturados (URL atual ou sessão anterior). */
export function getTrafficParams(): TrafficParams {
  try {
    const stored = window.sessionStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored) as TrafficParams;
  } catch {
    /* sessionStorage indisponível: ignora silenciosamente */
  }
  const search = new URLSearchParams(window.location.search);
  const fromUrl: TrafficParams = {};
  for (const key of UTM_KEYS) {
    const value = search.get(key);
    if (value) fromUrl[key] = value;
  }
  return fromUrl;
}

/**
 * Monta a URL de checkout com os parâmetros de tráfego anexados.
 * Retorna "" quando o checkout ainda não foi configurado.
 */
export function buildCheckoutUrl(): string {
  const base = siteConfig.checkout.url.trim();
  if (!base) return "";
  const params = getTrafficParams();
  const url = new URL(base, window.location.origin);
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }
  return url.toString();
}

/** Injeta o Pixel da Meta apenas se houver ID real configurado. */
export function initPixel(): void {
  const pixelId = siteConfig.pixel.id.trim();
  if (!pixelId || window.fbq) return;

  const sdk: FbqFn = function (this: FbqFn, ...args: unknown[]) {
    if (sdk.callMethod) {
      sdk.callMethod.apply(sdk, args);
    } else {
      sdk.queue?.push(args);
    }
  };
  sdk.push = sdk;
  sdk.loaded = true;
  sdk.version = "2.0";
  sdk.queue = [];
  window.fbq = sdk;
  window._fbq = sdk;

  window.fbq("init", pixelId);
  window.fbq("track", "PageView");

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);
}

function pixelTrack(event: string, params?: Record<string, unknown>): void {
  window.fbq?.("track", event, params);
}

/** Evento de conteúdo visto — dispara quando a oferta entra na tela. */
export function trackViewContent(): void {
  pixelTrack("ViewContent", { content_name: siteConfig.productName });
}

/** Evento de início de checkout — dispara no clique do CTA da oferta. */
export function trackInitiateCheckout(): void {
  pixelTrack("InitiateCheckout", { content_name: siteConfig.productName });
}

/**
 * Evento de compra — chamar SOMENTE na página de confirmação real
 * (obrigado) ou a partir do webhook da plataforma de pagamento,
 * nunca nesta landing page.
 */
export function trackPurchase(value?: number, currency = "BRL"): void {
  pixelTrack("Purchase", { value, currency, content_name: siteConfig.productName });
}
