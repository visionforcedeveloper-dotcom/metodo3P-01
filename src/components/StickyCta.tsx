import { useEffect, useState } from "react";
import { CtaButton } from "./CtaButton";

/**
 * Barra discreta de CTA fixa no rodapé (mobile e desktop),
 * exibida somente depois que o visitante passa do hero.
 * Não é um pop-up e pode ser fechada.
 */
export function StickyCta() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible || dismissed) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-ink/90 backdrop-blur-md">
      <div className="section-shell flex items-center justify-between gap-4 py-3">
        <p className="hidden font-display text-sm font-semibold text-white/80 sm:block">
          Pronta para conhecer o método?
        </p>
        <div className="flex flex-1 items-center justify-end gap-3">
          <CtaButton label="Quero conhecer" target="offer" />
          <button
            type="button"
            aria-label="Fechar barra de chamada"
            onClick={() => setDismissed(true)}
            className="rounded-full border border-white/15 px-2.5 py-1 text-xs text-white/60 transition-colors hover:border-white/40 hover:text-white"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}
