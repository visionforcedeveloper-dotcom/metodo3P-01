import { useEffect, useRef } from "react";
import { BadgeCheck, Clock, MonitorSmartphone, ShieldCheck } from "lucide-react";
import { CtaButton } from "../components/CtaButton";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { siteConfig } from "../config/site";
import { deliverables, modules } from "../data/offer";
import { trackViewContent } from "../lib/tracking";

/** BLOCO 08 — APRESENTAÇÃO DA OFERTA */
export function Offer() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewedRef = useRef(false);

  // Dispara o evento ViewContent do Pixel quando a oferta fica visível.
  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !viewedRef.current) {
            viewedRef.current = true;
            trackViewContent();
            observer.disconnect();
          }
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const priceLabel = siteConfig.offer.price.trim() || "a configurar";
  const checkoutReady = siteConfig.checkout.url.trim().length > 0;

  const metaRows = [
    {
      icon: MonitorSmartphone,
      label: "Formato de acesso",
      value: siteConfig.offer.accessFormat,
    },
    {
      icon: Clock,
      label: "Ritmo",
      value: "Acesso contínuo às aulas gravadas, no seu horário.",
    },
    {
      icon: BadgeCheck,
      label: "Suporte",
      value:
        siteConfig.offer.support.trim() ||
        "Condições de suporte conforme descritas na página de venda e no e-mail de confirmação.",
    },
    {
      icon: ShieldCheck,
      label: "Garantia e reembolso",
      value:
        siteConfig.offer.guarantee.trim() ||
        "Conforme a política de reembolso vigente — consulte o link no rodapé desta página.",
    },
  ];

  return (
    <section id="oferta" ref={sectionRef} className="scroll-mt-offset py-16 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="A oferta"
          title={
            <>
              Agora você já conhece o mecanismo.{" "}
              <span className="text-gradient">Veja como aprender a aplicar esse processo.</span>
            </>
          }
          description={`${siteConfig.productName}: um treinamento digital que reúne, em um só lugar, as orientações para aplicar o Método 3P na prática.`}
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          {/* Coluna esquerda: entregáveis */}
          <Reveal>
            <article className="glass-card h-full p-7 sm:p-9">
              <h3 className="font-display text-xl font-bold">O que você recebe</h3>
              <ul className="mt-6 space-y-4">
                {deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-salmon" aria-hidden />
                    <span className="text-sm leading-relaxed text-white/75">{item}</span>
                  </li>
                ))}
              </ul>

              <h3 className="mt-10 font-display text-xl font-bold">Conteúdo dos módulos</h3>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {modules.map((module) => (
                  <li
                    key={module.number}
                    className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white/75"
                  >
                    <span className="mr-2 font-display font-bold text-salmon/70">{module.number}</span>
                    {module.title}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          {/* Coluna direita: card de compra */}
          <Reveal delay={140}>
            <aside className="sticky top-8 rounded-3xl border border-salmon/30 bg-gradient-to-b from-salmon/15 via-wine to-ink p-7 shadow-card sm:p-9">
              <p className="eyebrow">Investimento</p>
              <p className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white">
                {priceLabel}
              </p>
              <p className="mt-2 text-sm text-white/60">
                {siteConfig.offer.paymentTerms.trim() ||
                  "Condições de pagamento exibidas no checkout seguro."}
              </p>

              <div className="mt-7 space-y-5 border-t border-white/10 pt-6">
                {metaRows.map((row) => (
                  <div key={row.label} className="flex items-start gap-3">
                    <row.icon className="mt-0.5 h-5 w-5 shrink-0 text-salmon" aria-hidden />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-salmon/80">
                        {row.label}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-white/70">{row.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <CtaButton label="Quero acessar o treinamento" target="offer" className="w-full" />
                {!checkoutReady ? (
                  <p className="mt-3 text-center text-xs text-white/45">
                    Link de checkout ainda não configurado — defina-o em{" "}
                    <code className="text-salmon/80">src/config/site.ts</code>.
                  </p>
                ) : (
                  <p className="mt-3 text-center text-xs text-white/45">
                    Compra processada pela plataforma de pagamento em ambiente seguro.
                  </p>
                )}
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
