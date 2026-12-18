import { Link2, Smartphone, Video } from "lucide-react";
import { CtaButton } from "../components/CtaButton";
import { PhoneMockup } from "../components/PhoneMockup";
import { Reveal } from "../components/Reveal";

/** BLOCO 01 — HERO */
export function Hero() {
  return (
    <header className="relative overflow-hidden pb-16 pt-14 sm:pb-24 sm:pt-20">
      <div className="section-shell grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
        <div>
          <Reveal>
            <p className="eyebrow mb-5 inline-flex items-center gap-2 rounded-full border border-salmon/30 bg-salmon/5 px-4 py-2">
              <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-salmon" />
              Uma nova possibilidade no digital
            </p>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="heading-xl">
              E se o seu celular pudesse se transformar em uma ferramenta para{" "}
              <span className="text-gradient">construir uma nova fonte de renda</span>?
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="body-text mt-6 max-w-xl text-lg">
              Descubra como funciona um modelo digital que permite divulgar produtos de outras
              empresas, criar conteúdos pelo celular e receber comissões por vendas elegíveis.
            </p>
          </Reveal>

          <Reveal delay={300} className="mt-9">
            <CtaButton
              label="Quero descobrir como funciona"
              target="scroll"
              scrollTo="descoberta"
              note="Conheça o método e veja como funciona antes de decidir."
            />
          </Reveal>

          <Reveal delay={400}>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/50">
              <span className="inline-flex items-center gap-2">
                <Smartphone className="h-4 w-4 text-salmon" />
                Aprenda usando o celular
              </span>
              <span className="inline-flex items-center gap-2">
                <Video className="h-4 w-4 text-salmon" />
                Conteúdo em vídeos curtos
              </span>
              <span className="inline-flex items-center gap-2">
                <Link2 className="h-4 w-4 text-salmon" />
                Divulgação por links rastreáveis
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative">
          <div className="relative">
            <PhoneMockup />
            {/* Chips flutuantes em torno do mockup */}
            <div className="absolute -left-2 top-6 hidden animate-float rounded-2xl border border-white/10 bg-wine/80 px-4 py-2 text-xs font-semibold text-blush shadow-card backdrop-blur sm:block">
              Produto escolhido
            </div>
            <div
              className="absolute -right-2 top-1/3 hidden animate-float rounded-2xl border border-white/10 bg-wine/80 px-4 py-2 text-xs font-semibold text-blush shadow-card backdrop-blur sm:block"
              style={{ animationDelay: "1.2s" }}
            >
              Vídeo publicado
            </div>
            <div
              className="absolute -left-6 bottom-16 hidden animate-float rounded-2xl border border-white/10 bg-wine/80 px-4 py-2 text-xs font-semibold text-blush shadow-card backdrop-blur sm:block"
              style={{ animationDelay: "0.6s" }}
            >
              Comissão por venda elegível
            </div>
          </div>
        </Reveal>
      </div>

      <p className="section-shell mt-12 text-xs leading-relaxed text-white/35">
        Página educativa sobre um modelo de divulgação por comissionamento. Comissões dependem das
        regras das plataformas e não há garantia de resultados financeiros.
      </p>
    </header>
  );
}
