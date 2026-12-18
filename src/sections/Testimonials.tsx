import { MessageSquareQuote, Video } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";

/**
 * BLOCO 07 — DEPOIMENTOS
 *
 * Espaço reservado para depoimentos REAIS. Nenhum nome, foto, print ou
 * história foi inventado. Cada card abaixo é um placeholder identificado,
 * a ser substituído somente por conteúdo real e autorizado.
 */
const placeholders = [
  {
    icon: Video,
    label: "Depoimento em vídeo — a inserir",
    hint: "Substitua este bloco por um vídeo de aluna com autorização de uso.",
  },
  {
    icon: MessageSquareQuote,
    label: "Depoimento em texto — a inserir",
    hint: "Substitua por um relato real, com nome e autorização da pessoa citada.",
  },
  {
    icon: MessageSquareQuote,
    label: "Depoimento em texto — a inserir",
    hint: "Substitua por um relato real, com nome e autorização da pessoa citada.",
  },
];

export function Testimonials() {
  return (
    <section id="depoimentos" className="scroll-mt-offset py-16 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Depoimentos"
          title={
            <>
              O que dizem quem já <span className="text-gradient">participou</span>.
            </>
          }
          description="Esta seção está preparada para receber depoimentos reais de participantes. Nenhum conteúdo de prova foi fabricado: os blocos abaixo são espaços reservados e serão substituídos por materiais reais, com autorização de uso."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {placeholders.map((item, index) => (
            <Reveal key={item.label} delay={index * 120}>
              <article className="flex h-full min-h-56 flex-col items-center justify-center rounded-3xl border border-dashed border-white/20 bg-white/[0.02] p-7 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-salmon/10 text-salmon/70">
                  <item.icon className="h-6 w-6" aria-hidden />
                </div>
                <p className="mt-5 font-display text-sm font-bold uppercase tracking-wide text-salmon/80">
                  {item.label}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-white/45">{item.hint}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
