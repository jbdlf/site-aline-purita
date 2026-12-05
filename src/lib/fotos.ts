import type { ImageMetadata } from 'astro';

/**
 * Carrega automaticamente qualquer foto colocada em `src/assets/fotos/`
 * (.jpg, .jpeg, .png, .webp). O nome do arquivo, sem extensão, vira a chave:
 * `perfil.jpg` → foto('perfil'). Se a foto não existir, `foto()` devolve
 * `undefined` e o componente mostra a ilustração SVG do Protótipo C, sem erro de build.
 */
const arquivos = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/fotos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true },
);

const porNome = new Map<string, ImageMetadata>();
for (const [caminho, modulo] of Object.entries(arquivos)) {
  const base = caminho.split('/').pop() ?? '';
  const nome = base.replace(/\.[^.]+$/, '').toLowerCase();
  if (nome && !porNome.has(nome)) porNome.set(nome, modulo.default);
}

export function foto(nome: string): ImageMetadata | undefined {
  return porNome.get(nome.toLowerCase());
}

export function fotosDisponiveis(): string[] {
  return [...porNome.keys()].sort();
}

/** Larguras geradas por uso (em px), para `srcset` com AVIF e WebP. */
export const LARGURAS = {
  avatar: [136, 272, 408],
  slide: [480, 768, 1080, 1440, 1920],
  sobre: [520, 800, 1040],
  espaco: [360, 540, 720],
  banner: [96, 192, 288],
} as const;

export const FORMATOS = ['avif', 'webp'] as const;
