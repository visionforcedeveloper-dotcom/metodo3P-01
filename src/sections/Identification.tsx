import { Link2, Smartphone, Video } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";

const cards = [
  {
    icon: Smartphone,
    title: "Utilize o celular como ferramenta de criação",
    description:
      "Grave, edite e publique a partir do aparelho que já está na sua mão, em horários que couberem na sua rotina.",
  },
  {
    icon: Video,
    title: "Aprenda a apresentar produtos por vídeos",
    description:
      "Estruture vídeos curtos que mostram características e benefícios reais dos produtos que você escolher divulgar.",
  },
  {
    icon: Link2,
    title: "Conheça o modelo de divulgação por comissão",
    description:
      "Divulgue produtos de terceiros com links rastreáveis e entenda como vendas elegíveis geram comissões.",
  },
];

/** BLOCO 02 — IDENTIFICAÇÃO */
export function Identification() {
  return (
    <section className="scroll-mt-offset py-16 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Para quem está começando"
          title={
            <>
              Você não precisa começar <span className="text-gradient">criando uma loja</span>.
            </>
          }
          description="É possível aprender uma habilidade digital sem administrar estoque, sem embalar pedidos e sem lidar com logística. Quem produz, armazena e envia o produto é o vendedor. Você aprende a divulgar."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {cards.map((card, index) => (
            <Reveal key={card.title} delay={index * 120}>
              <article className="glass-card h-full p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-salmon/30 to-blush/10 text-salmon">
                  <card.icon className="h-6 w-6" aria-hidden />
                </div>
                <h3 className="mt-6 font-display text-lg font-bold leading-snug">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{card.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
