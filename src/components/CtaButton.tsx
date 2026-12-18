import { type AnchorHTMLAttributes } from "react";
import { ArrowRight } from "lucide-react";
import {
  buildCheckoutUrl,
  trackInitiateCheckout,
} from "../lib/tracking";

type Variant = "primary" | "outline";

type CtaButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  label: string;
  /** "offer" leva ao checkout configurado; "scroll" desce até a seção da oferta. */
  target: "offer" | "scroll";
  variant?: Variant;
  note?: string;
  /** Seletor da seção para onde o botão rola quando não há checkout configurado. */
  scrollTo?: string;
};

/**
 * Botão de CTA único do projeto.
 * - Com checkout configurado: abre a URL com UTMs anexadas e dispara
 *   o evento InitiateCheckout do Pixel.
 * - Sem checkout configurado: aponta para a própria seção da oferta.
 */
export function CtaButton({ label, target, variant = "primary", note, scrollTo, ...rest }: CtaButtonProps) {
  const url = target === "offer" ? buildCheckoutUrl() : "";
  const anchor = `#${scrollTo ?? "oferta"}`;
  const href = target === "offer" ? url || anchor : anchor;

  const styles =
    variant === "primary"
      ? "group inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-gradient-to-r from-salmon to-blush px-8 py-4 font-display text-sm font-bold uppercase tracking-wide text-ink shadow-glow transition-transform duration-300 hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-salmon sm:text-base"
      : "group inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-full border border-salmon/40 px-8 py-4 font-display text-sm font-bold uppercase tracking-wide text-salmon transition-colors duration-300 hover:border-salmon hover:bg-salmon/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-salmon sm:text-base";

  return (
    <div className="flex w-full flex-col items-center gap-3 sm:w-auto">
      <a
        {...rest}
        href={href}
        target={target === "offer" && url ? "_blank" : undefined}
        rel={target === "offer" && url ? "noopener noreferrer" : undefined}
        className={styles}
        onClick={() => {
          if (target === "offer") trackInitiateCheckout();
        }}
      >
        {label}
        <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
      </a>
      {note ? <p className="text-center text-xs text-white/50">{note}</p> : null}
    </div>
  );
}
