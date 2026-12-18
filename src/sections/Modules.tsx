import { GraduationCap } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { modules } from "../data/offer";

/** BLOCO 06 — O QUE SERÁ ENSINADO */
export function Modules() {
  return (
    <section id="conteudo" className="scroll-mt-offset border-y border-white/5 bg-wine/40 py-16 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="O que será ensinado"
          title={
            <>
              Do primeiro contato com o modelo até o{" "}
              <span className="text-gradient">acompanhamento dos resultados</span>.
            </>
          }
          description="Um percurso organizado em módulos progressivos, pensado para quem está começando do zero e quer entender cada etapa antes de executar."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((module, index) => (
            <Reveal key={module.number} delay={(index % 3) * 120}>
              <article className="glass-card group h-full p-7 transition-transform duration-300 hover:-translate-y-1">
                <div className="flex items-start justify-between">
                  <span className="font-display text-3xl font-extrabold text-salmon/25 transition-colors duration-300 group-hover:text-salmon/60">
                    {module.number}
                  </span>
                  <GraduationCap className="h-5 w-5 text-salmon/60" aria-hidden />
                </div>
                <h3 className="mt-4 font-display text-base font-bold leading-snug">{module.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{module.description}</p>
              </article>
            </Reveal>
          ))}

          {/* Card de fechamento da grade */}
          <Reveal delay={240}>
            <article className="flex h-full flex-col justify-center rounded-3xl border border-dashed border-salmon/40 bg-salmon/5 p-7">
              <p className="font-display text-lg font-bold leading-snug">
                Conteúdo estruturado para assistir{" "}
                <span className="text-gradient">no seu ritmo</span>.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-white/60">
                Videoaulas objetivas, feitas para acompanhar pelo celular entre uma tarefa e outra
                do dia.
              </p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
