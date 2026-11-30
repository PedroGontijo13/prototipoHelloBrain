# Protótipo 2 — documentação

Índice da documentação do redesign da Hellobrain (layout 2, agora na rota principal `/`), separado do protótipo 1 (`/prototipo-1`, o site atual clonado).

- [`design-system.md`](./design-system.md) — de onde veio o design system "Playful Geometric", como foi integrado ao Next.js e onde editar tokens/componentes.
- [`conteudo.md`](./conteudo.md) — de onde vem o conteúdo real (preços, textos, imagens) usado nas páginas.
- [`pagina-produto.md`](./pagina-produto.md) — estrutura da página de produto (`/produto/[handle]`), inspirada em Gray Matter e Grüns, com o que é conceito proposto vs. o que já existe hoje.
- [`mobile.md`](./mobile.md) — o que foi ajustado especificamente pro mobile e por quê.

## Mapa de rotas

| Rota | O quê |
|---|---|
| `/` | Protótipo 1 — clone fiel do site atual (CSS simples, cores originais) |
| `/` | Layout 2 (principal) — landing redesenhada com o design system Playful Geometric |
| `/prototipo-1` | Protótipo 1 — clone do site atual |
| `/produto/focus` | Página de produto do Focus |
| `/produto/nostress` | Página de produto do NoStress |

## Rodando localmente

```bash
npm run dev
```

Os dois protótipos coexistem no mesmo projeto Next.js — `/prototipo-1` usa `app/home.css` (import global em `app/layout.tsx`), `/` e `/produto/*` usam Tailwind + `app/(layout2)/design-system.css` com `preflight` desligado para não vazar reset de CSS entre as duas rotas (ver [`mobile.md`](./mobile.md) para o detalhe do bug de `scroll-behavior` que isso já causou).
