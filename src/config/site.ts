/**
 * ARQUIVO ÚNICO DE CONFIGURAÇÃO COMERCIAL E DE TRACKING.
 *
 * Tudo que varia entre campanhas/testes fica aqui:
 * - link de checkout;
 * - preço e condições da oferta;
 * - ID do Meta Pixel;
 * - dados do responsável pela oferta e do rodapé.
 *
 * Não coloque IDs fictícios: enquanto os campos abaixo estiverem vazios,
 * a página funciona em modo demonstração (o CTA da oferta aponta para a
 * própria seção da oferta) e nenhum script do Pixel é carregado.
 */

export const siteConfig = {
  /** Nome do treinamento exibido na oferta e no rodapé. */
  productName: "Treinamento Método 3P",

  checkout: {
    /**
     * URL REAL do checkout (ex.: https://pay.kiwify.com.br/xxxxxx).
     * Deixe "" até ter o link definitivo.
     */
    url: "",
  },

  pixel: {
    /** ID real do Meta Pixel. Enquanto "" for mantido, nenhum script é injetado. */
    id: "",
  },

  offer: {
    /** Preço de exibição. Ex.: "R$ 97". Vazio => "a configurar". */
    price: "",
    /** Condição de pagamento opcional. Ex.: "pagamento único, acesso imediato". */
    paymentTerms: "",
    /** Garantia conforme condições reais. Ex.: "7 dias para reembolso, conforme política". */
    guarantee: "",
    /** Descreva o suporte efetivamente oferecido. Vazio => o item não é exibido. */
    support: "",
    /** Formato de acesso ao treinamento. */
    accessFormat: "Acesso digital pela área de membros, pelo celular ou computador.",
  },

  legal: {
    /** Nome ou razão social do responsável pela oferta. */
    responsible: "",
    /** E-mail de contato exibido no rodapé. */
    contactEmail: "",
  },
};
