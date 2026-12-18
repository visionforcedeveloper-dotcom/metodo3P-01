import { ChevronRight, PackageSearch, Video, Send, MousePointerClick, BadgePercent } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { sampleProducts } from "../data/offer";

const flow = [
  {
    icon: PackageSearch,
    title: "Escolha do produto",
    description: "Você pesquisa um produto com potencial de divulgação na plataforma parceira.",
  },
  {
    icon: Video,
    title: "Criação do vídeo",
    description: "Grava um vídeo curto pelo celular apresentando características reais do produto.",
  },
  {
    icon: Send,
    title: "Publicação",
    description: "Publica o conteúdo e insere o link rastreável do produto.",
  },
  {
    icon: MousePointerClick,
    title: "Clique no link",
    description: "Alguém interessado clica no seu link e é levado à página da loja.",
  },
  {
    icon: BadgePercent,
    title: "Possível comissão",
    description:
      "Se a venda for elegível e atribuída ao seu link, a comissão é registrada pelo programa.",
  },
];

/** BLOCO 05 — DEMONSTRAÇÃO VISUAL */
export function DemoFlow() {
  return (
    <section id="demonstracao" className="scroll-mt-offset py-16 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Demonstração"
          title={
            <>
              O caminho completo, <span className="text-gradient">passo a passo</span>.
            </>
          }
          description="Um fluxo ilustrado do começo ao fim: da escolha do produto ao registro de uma possível comissão. Os produtos exibidos abaixo são exemplos ilustrativos."
        />

        {/* Fluxo horizontal com conexões */}
        <div className="mt-12 grid gap-6 lg:grid-cols-5">
          {flow.map((item, index) => (
            <Reveal key={item.title} delay={index * 110}>
              <article className="glass-card relative h-full p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-salmon/30 to-blush/10 text-salmon">
                  <item.icon className="h-6 w-6" aria-hidden />
                </div>
                <span className="absolute right-5 top-5 font-display text-xs font-bold text-white/25">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 font-display text-base font-bold leading-snug">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{item.description}</p>
                {index < flow.length - 1 ? (
                  <ChevronRight
                    className="absolute -right-4 top-1/2 hidden h-6 w-6 -translate-y-1/2 text-salmon/50 lg:block"
                    aria-hidden
                  />
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>

        {/* Carrossel contínuo de produtos fictícios */}
        <Reveal delay={150} className="mt-12">
          <div className="glass-card overflow-hidden p-6 sm:p-8">
            <p className="eyebrow mb-5">Vitrine de exemplos ilustrativos</p>
            <div className="relative overflow-hidden">
              <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-wine to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-wine to-transparent" />
              <div className="flex w-max animate-marquee gap-4">
                {[...sampleProducts, ...sampleProducts].map((product, index) => (
                  <div
                    key={`${product.name}-${index}`}
                    className="w-52 shrink-0 rounded-2xl border border-white/10 bg-ink/70 p-4"
                  >
                    <div className="flex h-24 items-center justify-center rounded-xl bg-gradient-to-br from-wine to-ink">
                      <PackageSearch className="h-8 w-8 text-salmon/60" aria-hidden />
                    </div>
                    <p className="mt-3 truncate text-sm font-semibold text-white/90">{product.name}</p>
                    <p className="text-xs text-white/40">
                      categoria: {product.tag} · exemplo ilustrativo
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
