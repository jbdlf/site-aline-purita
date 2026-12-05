#!/usr/bin/env node
/**
 * Gera public/og-image.png (1200×630, prévia de link no WhatsApp/Instagram, que não
 * aceitam SVG) e public/apple-touch-icon.png (180×180) a partir de SVG, via sharp.
 *
 * Uso: `bun run og` (ou `npm run og`). Só precisa rodar de novo se mudar o texto.
 * Na primeira vez, baixa as fontes Cormorant Garamond e Manrope (licença OFL, do
 * repositório google/fonts) para node_modules/.cache/og-fontes/, para o texto sair
 * na tipografia do site e não na fonte do sistema.
 */
import { mkdir, writeFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pastaPublica = path.join(raiz, 'public');
const pastaFontes = path.join(raiz, 'node_modules', '.cache', 'og-fontes');

const FONTES = {
  'CormorantGaramond.ttf': 'ofl/cormorantgaramond/CormorantGaramond%5Bwght%5D.ttf',
  'CormorantGaramond-Italic.ttf': 'ofl/cormorantgaramond/CormorantGaramond-Italic%5Bwght%5D.ttf',
  'Manrope.ttf': 'ofl/manrope/Manrope%5Bwght%5D.ttf',
};

async function existe(arquivo) {
  try {
    await access(arquivo);
    return true;
  } catch {
    return false;
  }
}

async function prepararFontes() {
  await mkdir(pastaFontes, { recursive: true });
  for (const [nome, caminho] of Object.entries(FONTES)) {
    const destino = path.join(pastaFontes, nome);
    if (await existe(destino)) continue;
    const url = `https://github.com/google/fonts/raw/main/${caminho}`;
    const resposta = await fetch(url);
    if (!resposta.ok) throw new Error(`Falha ao baixar ${url}: HTTP ${resposta.status}`);
    await writeFile(destino, Buffer.from(await resposta.arrayBuffer()));
    console.log(`fonte baixada: ${nome}`);
  }
  const conf = `<?xml version="1.0"?>
<!DOCTYPE fontconfig SYSTEM "fonts.dtd">
<fontconfig>
  <dir>${pastaFontes}</dir>
  <include ignore_missing="yes">/etc/fonts/fonts.conf</include>
  <cachedir>${path.join(pastaFontes, 'cache')}</cachedir>
</fontconfig>
`;
  const arquivoConf = path.join(pastaFontes, 'fonts.conf');
  await writeFile(arquivoConf, conf);
  // Precisa estar definido antes de o sharp (librsvg/pango) carregar.
  process.env.FONTCONFIG_FILE = arquivoConf;
}

const W = 1200;
const H = 630;

// Bolhas suaves (mesma ideia do topo do site), posições fixas.
const bolhas = [
  [96, 120, 26], [188, 486, 14], [302, 92, 10], [1040, 118, 22], [1118, 300, 12],
  [952, 520, 18], [860, 74, 9], [150, 300, 8], [1010, 420, 7], [250, 560, 11],
]
  .map(
    ([x, y, r]) =>
      `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#bolha)" stroke="#FFFFFF" stroke-opacity=".7" stroke-width="1.2"/>`,
  )
  .join('\n    ');

const svgOg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="fundo" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FFF8F7"/>
      <stop offset=".55" stop-color="#FBEDEC"/>
      <stop offset="1" stop-color="#F3DADB"/>
    </linearGradient>
    <radialGradient id="luz1" cx=".12" cy=".1" r=".55">
      <stop offset="0" stop-color="#F2CFCB" stop-opacity=".75"/>
      <stop offset="1" stop-color="#F2CFCB" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="luz2" cx=".92" cy=".95" r=".6">
      <stop offset="0" stop-color="#E9BAB9" stop-opacity=".6"/>
      <stop offset="1" stop-color="#E9BAB9" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="bolha" cx=".32" cy=".3" r=".75">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity=".95"/>
      <stop offset=".45" stop-color="#FFFFFF" stop-opacity=".35"/>
      <stop offset="1" stop-color="#FFFFFF" stop-opacity=".05"/>
    </radialGradient>
    <linearGradient id="medalha" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FFFFFF"/>
      <stop offset="1" stop-color="#F6E6E7"/>
    </linearGradient>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#fundo)"/>
  <rect width="${W}" height="${H}" fill="url(#luz1)"/>
  <rect width="${W}" height="${H}" fill="url(#luz2)"/>
  <path d="M0 520 C 200 470, 380 560, 600 520 S 980 470, 1200 510 L 1200 630 L 0 630 Z" fill="#FFFFFF" opacity=".45"/>
  <path d="M0 565 C 220 535, 420 600, 640 570 S 1000 540, 1200 560 L 1200 630 L 0 630 Z" fill="#FFF8F7" opacity=".9"/>
  <g>
    ${bolhas}
  </g>

  <!-- Moldura fina -->
  <rect x="28" y="28" width="${W - 56}" height="${H - 56}" rx="28" fill="none" stroke="#CF7481" stroke-opacity=".28" stroke-width="1.5"/>

  <!-- Medalhão AP -->
  <g transform="translate(600 132)">
    <circle r="62" fill="url(#medalha)" stroke="#FFFFFF" stroke-width="5"/>
    <circle r="62" fill="none" stroke="#F0DEDF" stroke-width="1"/>
    <circle r="54" fill="none" stroke="#CF7481" stroke-opacity=".55" stroke-width="1.2"/>
    <g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" transform="scale(1.38) translate(-32 -31.5)">
      <path d="M13.5 44 L 22.5 19 L 31.5 44 M 17 35.5 H 28" stroke="#2B1415"/>
      <path d="M37.5 44 V 19.5 H 44 C 49 19.5 51.5 22.4 51.5 26.6 C 51.5 30.8 49 33.6 44 33.6 H 37.5" stroke="#CF7481"/>
    </g>
  </g>

  <!-- Nome -->
  <text x="600" y="268" text-anchor="middle" font-family="Cormorant Garamond" font-style="italic" font-weight="500" font-size="50" fill="#BC606D">Dra.</text>
  <text x="600" y="366" text-anchor="middle" font-family="Cormorant Garamond" font-weight="600" font-size="112" fill="#2B1415" letter-spacing="1">Aline Purita</text>

  <!-- Subtítulo -->
  <g transform="translate(600 424)">
    <line x1="-276" y1="-8" x2="-212" y2="-8" stroke="#CF7481" stroke-width="1.5" stroke-opacity=".7"/>
    <line x1="212" y1="-8" x2="276" y2="-8" stroke="#CF7481" stroke-width="1.5" stroke-opacity=".7"/>
    <text x="0" y="0" text-anchor="middle" font-family="Manrope" font-weight="700" font-size="24" letter-spacing="6" fill="#BC606D">ESTÉTICA BIOCELULAR</text>
  </g>
  <text x="600" y="476" text-anchor="middle" font-family="Manrope" font-weight="600" font-size="23" fill="#7A5456">Enfermeira Esteticista · COREN-SP 369451</text>

  <!-- Local e domínio -->
  <text x="600" y="560" text-anchor="middle" font-family="Manrope" font-weight="600" font-size="21" fill="#7A5456" letter-spacing="1">Instituto Roma · Jaú/SP  ·  alinepurita.com.br</text>
</svg>`;

const svgIcone = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 64 64">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FFF8F7"/>
      <stop offset="1" stop-color="#F6E6E7"/>
    </linearGradient>
  </defs>
  <rect width="64" height="64" fill="url(#g)"/>
  <circle cx="32" cy="32" r="25" fill="none" stroke="#CF7481" stroke-width="1" opacity=".6"/>
  <g fill="none" stroke-linecap="round" stroke-linejoin="round" transform="translate(32 32) scale(.82) translate(-32 -32)">
    <path d="M13.5 44 L 22.5 19 L 31.5 44 M 17 35.5 H 28" stroke="#2B1415" stroke-width="3"/>
    <path d="M37.5 44 V 19.5 H 44 C 49 19.5 51.5 22.4 51.5 26.6 C 51.5 30.8 49 33.6 44 33.6 H 37.5" stroke="#CF7481" stroke-width="3"/>
  </g>
</svg>`;

async function principal() {
  try {
    await prepararFontes();
  } catch (erro) {
    console.warn(`Aviso: fontes não baixadas (${erro.message}); o texto usará a fonte serifada do sistema.`);
  }
  const { default: sharp } = await import('sharp');

  const og = path.join(pastaPublica, 'og-image.png');
  await sharp(Buffer.from(svgOg), { density: 72 })
    .resize(W, H)
    .png({ compressionLevel: 9, palette: false })
    .toFile(og);

  const icone = path.join(pastaPublica, 'apple-touch-icon.png');
  await sharp(Buffer.from(svgIcone)).resize(180, 180).png({ compressionLevel: 9 }).toFile(icone);

  const meta = await sharp(og).metadata();
  console.log(`og-image.png: ${meta.width}×${meta.height} ${meta.format}`);
  console.log('apple-touch-icon.png: 180×180 png');
}

principal().catch((erro) => {
  console.error(erro);
  process.exit(1);
});
