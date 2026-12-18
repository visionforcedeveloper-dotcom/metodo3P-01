export type Module = {
  number: string;
  title: string;
  description: string;
};

/** BLOCO 06 — conteúdo programático exibido em cards. */
export const modules: Module[] = [
  {
    number: "01",
    title: "Introdução ao marketing de afiliados",
    description:
      "O que é o modelo, como ele funciona na prática e por que empresas pagam comissões por divulgação.",
  },
  {
    number: "02",
    title: "Como funcionam os programas de afiliados",
    description:
      "Programas de plataformas como Shopee, Mercado Livre e TikTok Shop, regras de atribuição e boas práticas.",
  },
  {
    number: "03",
    title: "Pesquisa e seleção de produtos",
    description:
      "Critérios simples para escolher produtos com potencial de divulgação dentro do seu cotidiano.",
  },
  {
    number: "04",
    title: "Criação de vídeos curtos",
    description:
      "Gravação e edição pelo celular, com estrutura clara para apresentar características reais dos produtos.",
  },
  {
    number: "05",
    title: "Roteiros de conteúdo",
    description:
      "Como transformar informações do produto em roteiros objetivos para vídeos de divulgação.",
  },
  {
    number: "06",
    title: "Divulgação dos links",
    description:
      "Como funcionam os links rastreáveis, onde inseri-los e como respeitar as regras de cada plataforma.",
  },
  {
    number: "07",
    title: "Acompanhamento de resultados",
    description:
      "Leitura de cliques e vendas atribuídas para decidir o próximo produto e o próximo vídeo.",
  },
];

export type Faq = { question: string; answer: string };

/** BLOCO 09 — perguntas expansíveis. */
export const faqItems: Faq[] = [
  {
    question: "Preciso aparecer nos vídeos?",
    answer:
      "Não é obrigatório. O treinamento apresenta formatos de vídeo que podem ser feitos apenas com o produto, com gravações de tela ou com narração. Se preferir aparecer, também há orientações para isso.",
  },
  {
    question: "Preciso comprar produtos?",
    answer:
      "Para começar a divulgar, não é necessário comprar estoque. Os produtos são de empresas e vendedores que participam dos programas de afiliados. Ter o produto em mãos pode ajudar na gravação, mas existem formatos de conteúdo que não exigem isso.",
  },
  {
    question: "Preciso ter seguidores?",
    answer:
      "Não. O conteúdo pode ser publicado em perfis novos, e o treinamento mostra como estruturar as publicações. Seguidores podem ajudar ao longo do tempo, mas não são um pré-requisito para começar.",
  },
  {
    question: "Como funcionam os links?",
    answer:
      "Ao participar de um programa de afiliados, você recebe um link rastreável para cada produto. Quando alguém compra através desse link e a venda é atribuída a ele, a comissão é registrada conforme as regras da plataforma.",
  },
  {
    question: "Como recebo as comissões?",
    answer:
      "Cada plataforma define suas próprias regras de atribuição, valores e forma de pagamento. O treinamento explica onde consultar essas informações e como acompanhar seus registros dentro de cada programa.",
  },
  {
    question: "Preciso investir em anúncios?",
    answer:
      "Não. O treinamento foca em publicação orgânica, feita pelo próprio celular. Anúncios são uma possibilidade futura e não são necessários para aplicar o que é ensinado.",
  },
  {
    question: "Existe garantia de ganhos?",
    answer:
      "Não. Nenhum resultado financeiro é garantido. As comissões dependem de fatores como esforço, constância, escolha de produtos e regras das plataformas. O que oferecemos é um treinamento educacional sobre como o modelo funciona.",
  },
  {
    question: "O que recebo após a compra?",
    answer:
      "Acesso à área de membros com os módulos listados nesta página, contendo videoaulas e orientações práticas. As condições de acesso, suporte e reembolso são exibidas na seção da oferta e na política de reembolso.",
  },
];

/** BLOCO 08 — itens entregues ao comprador (o que está incluso). */
export const deliverables: string[] = [
  "Acesso completo aos módulos listados nesta página",
  "Videoaulas práticas gravadas para assistir no celular",
  "Orientações para pesquisa de produtos nas plataformas parceiras",
  "Modelos de roteiro para vídeos curtos de divulgação",
  "Passo a passo para inserir e divulgar links rastreáveis",
  "Acesso pelo celular ou computador, no seu ritmo",
];

/** BLOCO 05 — exemplos fictícios de produtos (ilustrativos). */
export const sampleProducts = [
  { name: "Kit organizador de cozinha", tag: "Casa" },
  { name: "Fone bluetooth", tag: "Eletrônicos" },
  { name: "Bolsa maternal", tag: "Bolsas" },
  { name: "Garrafa térmica 750ml", tag: "Utilidades" },
  { name: "Luminária de mesa LED", tag: "Casa" },
];
