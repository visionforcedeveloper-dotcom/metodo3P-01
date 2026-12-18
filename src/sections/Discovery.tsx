import { Building2, MousePointerClick, Percent, UserCheck } from "lucide-react";
import { CtaButton } from "../components/CtaButton";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";

const steps = [
  {
    icon: Building2,
    title: "Empresas com programas de afiliados",
    description:
      "Vendedores e plataformas mantêm programas abertos a participantes que desejam divulgar produtos.",
  },
  {
    icon: UserCheck,
    title: "Você se cadastra e recebe links rastreáveis",
    description:
      "Cada produto ganha um link exclusivo, capaz de identificar que a divulgação partiu de você.",
  },
  {
    icon: MousePointerClick,
    title: "Alguém compra pelo seu link",
    description:
      "Quando uma venda é atribuída ao seu link, ela é registrada nas suas indicações dentro da plataforma.",
  },
  {
    icon: Percent,
    title: "A comissão é computada",
    description:
      "Conforme as regras de cada programa, vendas elegíveis geram comissionamento para quem divulgou.",
  },
];

/** BLOCO 03 — A DESCOBERTA */
export function Discovery() {
  return (
    <section id="descoberta" className="scroll-mt-offset py-16 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="A descoberta"
          title={
            <>
              Existe um modelo em que você não precisa{" "}
              <span className="text-gradient">fabricar, armazenar ou enviar</span> os produtos.
            </>
          }
          description="Empresas e vendedores precisam de pessoas que apresentem seus produtos na internet. Para isso, muitos mantêm programas de afiliados: você divulga com um link rastreável e pode receber comissões pelas vendas atribuídas a esse link. Veja como esse ciclo funciona."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 120}>
              <article className="glass-card relative h-full p-6">
                <span className="font-display text-xs font-bold tracking-widest text-salmon/70">
                  ETAPA {index + 1}
                </span>
                <div className="mt-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-salmon/30 to-blush/10 text-salmon">
                  <step.icon className="h-5 w-5" aria-hidden />
                </div>
                <h3 className="mt-5 font-display text-base font-bold leading-snug">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{step.description}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200} className="mt-12 flex justify-center">
          <CtaButton
            label="Quero descobrir como funciona"
            target="scroll"
            scrollTo="metodo"
            variant="outline"
          />
        </Reveal>
      </div>
    </section>
  );
}
