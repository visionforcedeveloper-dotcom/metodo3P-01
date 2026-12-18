import { PackageSearch, Video, Send } from "lucide-react";
import { CtaButton } from "../components/CtaButton";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";

const pillars = [
  {
    letter: "P",
    step: "Etapa 1",
    title: "Produto certo",
    icon: PackageSearch,
    description:
      "Pesquisar produtos e identificar oportunidades de divulgação dentro das plataformas parceiras.",
  },
  {
    letter: "P",
    step: "Etapa 2",
    title: "Promessa do vídeo",
    icon: Video,
    description:
      "Criar vídeos curtos que apresentem características e benefícios reais dos produtos escolhidos.",
  },
  {
    letter: "P",
    step: "Etapa 3",
    title: "Publicação inteligente",
    icon: Send,
    description:
      "Publicar conteúdos, divulgar links de afiliado e acompanhar os indicadores para ajustar a próxima publicação.",
  },
];

/** BLOCO 04 — O MECANISMO EXCLUSIVO: MÉTODO 3P */
export function Method3P() {
  return (
    <section id="metodo" className="scroll-mt-offset border-y border-white/5 bg-wine/40 py-16 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="O mecanismo exclusivo"
          title={
            <>
              Método <span className="text-gradient">3P</span>
            </>
          }
          description="Três etapas conectadas que organizam o processo de divulgação: o produto escolhido alimenta o vídeo, o vídeo leva à publicação, e a publicação gera os indicadores que orientam a próxima escolha."
        />

        {/* Ilustração da conexão entre as três etapas */}
        <Reveal delay={150} className="mt-10 flex items-center justify-center gap-2 sm:gap-4">
          {pillars.map((pillar, index) => (
            <div key={pillar.title} className="flex items-center gap-2 sm:gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-salmon/40 bg-gradient-to-br from-salmon/25 to-blush/10 font-display text-lg font-extrabold text-salmon shadow-glow sm:h-16 sm:w-16 sm:text-2xl">
                {pillar.letter}
              </div>
              {index < pillars.length - 1 ? (
                <div className="h-px w-6 bg-gradient-to-r from-salmon/70 to-salmon/10 sm:w-12" />
              ) : null}
            </div>
          ))}
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {pillars.map((pillar, index) => (
            <Reveal key={pillar.title} delay={index * 130}>
              <article className="glass-card h-full p-7">
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-salmon/30 bg-salmon/10 px-3 py-1 font-display text-[11px] font-bold uppercase tracking-widest text-salmon">
                    {pillar.step}
                  </span>
                  <pillar.icon className="h-6 w-6 text-salmon/80" aria-hidden />
                </div>
                <h3 className="mt-6 font-display text-xl font-bold">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{pillar.description}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200} className="mt-12 flex justify-center">
          <CtaButton
            label="Quero aprender o método"
            target="scroll"
            scrollTo="demonstracao"
          />
        </Reveal>
      </div>
    </section>
  );
}
