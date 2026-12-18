# Landing Page — Campanha 01 (Mães)

Página de vendas única (single page) para treinamento digital sobre marketing de afiliados
(Shopee, Mercado Livre, TikTok Shop), posicionada por descoberta, sem promessas de ganhos.

Stack: React 18 + TypeScript + Vite + Tailwind CSS + Lucide React.

## Rodando localmente

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
npm run preview
```

## Deploy na Vercel

1. Suba a pasta para um repositório (GitHub, GitLab ou Bitbucket).
2. Na Vercel: **New Project** → selecione o repositório.
3. A Vercel detecta o Vite automaticamente (build: `npm run build`, output: `dist`).
4. Ou, pela CLI: `npx vercel --prod`.

## Configuração comercial e de tracking — arquivo único

Tudo que precisa mudar entre campanhas e testes fica em **`src/config/site.ts`**:

| Campo | Para quê |
| --- | --- |
| `checkout.url` | Link real do checkout. Vazio = modo demonstração (CTA aponta para a seção da oferta). |
| `pixel.id` | ID real do Meta Pixel. Vazio = nenhum script do Meta é carregado. |
| `offer.*` | Preço, condições, garantia, suporte e formato de acesso. |
| `legal.*` | Responsável pela oferta e e-mail de contato do rodapé. |

Nomes, links de produto e módulos editáveis: `src/data/offer.ts`.

## Tracking implementado (`src/lib/tracking.ts`)

- `PageView` — disparado no carregamento (apenas com Pixel configurado).
- `ViewContent` — disparado quando a seção da oferta entra na tela.
- `InitiateCheckout` — disparado no clique do CTA da oferta.
- `Purchase` — **não** é disparado nesta página. Use `trackPurchase()` somente na
  página de obrigado (com confirmação real da compra) ou via webhook da plataforma.
- Parâmetros `utm_*` e `fbclid` são capturados, persistidos na sessão e anexados à
  URL de checkout automaticamente.

## Antes de subir tráfego (checklist)

- [ ] Preencher `checkout.url` e `pixel.id` em `src/config/site.ts`.
- [ ] Definir preço, garantia e suporte reais (`offer.*`).
- [ ] Substituir os placeholders de depoimentos por conteúdo real autorizado.
- [ ] Substituir `public/termos.html`, `public/privacidade.html` e `public/reembolso.html`
      pelos textos jurídicos definitivos.
- [ ] Preencher responsável e e-mail de contato no rodapé (`legal.*`).
