import { siteConfig } from "../config/site";

const legalLinks = [
  { label: "Termos de uso", href: "/termos.html" },
  { label: "Política de privacidade", href: "/privacidade.html" },
  { label: "Política de reembolso", href: "/reembolso.html" },
];

/** BLOCO 10 — RODAPÉ com espaços para dados legais do responsável. */
export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-wine/50 pb-28 pt-12">
      <div className="section-shell">
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <p className="font-display text-lg font-bold">
              {siteConfig.productName}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/50">
              Treinamento educacional sobre divulgação de produtos por links de afiliados. Este
              material não garante resultados financeiros.
            </p>
          </div>

          <div>
            <p className="eyebrow mb-3">Responsável pela oferta</p>
            <p className="text-sm text-white/60">
              {siteConfig.legal.responsible.trim() || "[inserir nome/razão social do responsável]"}
            </p>
            <p className="mt-2 text-sm text-white/60">
              {siteConfig.legal.contactEmail.trim() ? (
                <a
                  className="underline decoration-salmon/50 underline-offset-4 hover:text-salmon"
                  href={`mailto:${siteConfig.legal.contactEmail}`}
                >
                  {siteConfig.legal.contactEmail}
                </a>
              ) : (
                "[inserir e-mail de contato]"
              )}
            </p>
          </div>

          <div>
            <p className="eyebrow mb-3">Documentos</p>
            <ul className="space-y-2 text-sm">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 underline decoration-salmon/40 underline-offset-4 transition-colors hover:text-salmon"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 space-y-2 border-t border-white/10 pt-6 text-xs leading-relaxed text-white/35">
          <p>
            Este produto não garante a obtenção de resultados. Qualquer referência ao desempenho de
            uma estratégia não deve ser interpretada como garantia de ganhos. Comissões dependem das
            regras de atribuição de cada plataforma e de fatores individuais de execução.
          </p>
          <p>
            © {new Date().getFullYear()} {siteConfig.productName}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
