# Site — Dra. Aline Purita (Estética Biocelular)

Cartão de visitas digital mobile-first, em **Astro** (estático puro), publicado no **Cloudflare Pages** em
`https://alinepurita.com.br`. A linguagem visual é a do Protótipo C aprovado (`prototipos/prototipo-c-hub-visual.html`).

## Rodar no computador

Precisa de Node 22.23+ (o arquivo `.node-version` pede o 24) e do Bun ou do npm.

```bash
bun install          # ou: npm install
bun run dev          # abre em http://localhost:4321
bun run build        # gera o site final em dist/
bun run preview      # serve o dist/ para conferir
```

## Onde mudar cada coisa

| O quê | Onde |
| --- | --- |
| Textos, contatos, procedimentos, FAQ, endereço, horários, banners | `src/data/site.ts` (fonte única) |
| Fotos | `src/assets/fotos/` (ver abaixo) |
| Cores, tipografia e layout | `src/styles/global.css` |
| Componentes da página | `src/components/` e `src/pages/index.astro` |
| SEO, Open Graph, JSON-LD, Analytics | `src/layouts/Layout.astro` |
| Contato para a agenda | `public/dra-aline-purita.vcf` |
| Cabeçalhos de segurança e cache | `public/_headers` |

Mudou telefone, e-mail ou endereço? Mude **também** o `public/dra-aline-purita.vcf` e, se o texto da prévia
mudar, rode `bun run og` para regerar `public/og-image.png` (o texto dela está em `scripts/gerar-og-image.mjs`).

## Trocar as fotos

Coloque as fotos em `src/assets/fotos/` com os nomes de `src/assets/fotos/LEIA-ME.md`:
`perfil.jpg`, `sobre.jpg`, `slide-1.jpg` a `slide-4.jpg`, `espaco-1.jpg` a `espaco-3.jpg`
(e, opcionais, `banner-1.jpg` a `banner-4.jpg`). Pode ser `.jpg`, `.jpeg`, `.png` ou `.webp`.

O build encontra cada foto sozinho, gera AVIF e WebP em vários tamanhos e troca a ilustração provisória pela
foto. Foto que faltar continua como ilustração, sem erro de build.

## Publicar no Cloudflare Pages

1. Suba este repositório para o GitHub (privado) e, no Cloudflare: **Workers & Pages → Create → Pages →
   Connect to Git**, escolhendo o repositório.
2. Configuração do build:
   - Framework preset: **Astro**
   - Build command: `npm run build` (ou `bun run build`)
   - Build output directory: `dist`
   - Variável `NODE_VERSION` = `24` (se o painel não ler o `.node-version`)
3. **Custom domains → Set up a domain:** `alinepurita.com.br` (e `www.alinepurita.com.br`, redirecionando para o
   domínio sem www).
4. **Web Analytics (sem cookies):** em Cloudflare → Web Analytics, adicione o site e copie o token. No projeto
   do Pages, em **Settings → Variables and Secrets**, crie `PUBLIC_CF_ANALYTICS_TOKEN` com esse token e refaça o
   deploy. Sem a variável, o script de Analytics simplesmente não entra na página.

Cada `git push` no ramo principal publica uma nova versão; os outros ramos ganham uma prévia em
`*.pages.dev` (marcada como `noindex`).

## Depois de publicar

- Testar a prévia do link no WhatsApp e no [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/).
- Validar o JSON-LD no [Teste de pesquisa aprimorada](https://search.google.com/test/rich-results).
- Cadastrar o domínio no Google Search Console e enviar `https://alinepurita.com.br/sitemap.xml`.
- Links diretos para a bio do Instagram abrem a folha certa: `/#procedimentos`, `/#sobre`, `/#onde-atende`,
  `/#duvidas`.

## Decisões da entrevista (05/12/2026)

- Projeto independente e isolado do assistente pessoal (`~/assistente`).
- Stack definitiva: **Astro** (estático puro, otimização WebP/AVIF) + **Cloudflare Pages** (via GitHub com chave
  SSH dedicada) + **Cloudflare Web Analytics** (sem cookies) + **SEO local / Open Graph**.
- Escopo V1: Hero mobile (foto, COREN, WhatsApp), Principais procedimentos, Sobre a Aline, Fotos do consultório,
  Onde atende (Maps/Waze), Salvar contato (`.vcf`) + redes sociais, FAQ curto.
- Conteúdo confirmado em `CHECKLIST-ALINE.md`; Mentorias fora da V1 (não marcado no checklist).

## Estrutura

```
src/
  data/site.ts          dados confirmados (fonte única)
  lib/fotos.ts          carga automática das fotos (import.meta.glob + astro:assets)
  assets/fotos/         fotos reais (LEIA-ME.md com os nomes)
  layouts/Layout.astro  <head>: SEO, Open Graph, Twitter Card, JSON-LD, Analytics
  components/           SlideshowTopo, PerfilHero, BannerCard, BottomSheet, IconesSociais,
                        Rodape, Foto, FotoPlaceholder, Icones
  pages/index.astro     a página
  pages/sitemap.xml.ts  sitemap
  scripts/app.ts        JS leve: slideshow, folhas deslizantes, toast
  styles/global.css     estilos
public/                 vcf, favicon, og-image, apple-touch-icon, robots.txt, _headers
scripts/gerar-og-image.mjs  gera og-image.png e apple-touch-icon.png (sharp)
prototipos/             protótipos visuais da escolha (não vão ao site)
```
