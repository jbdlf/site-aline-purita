# Fotos do site

Coloque aqui as fotos reais com **exatamente** estes nomes (`.jpg`, `.jpeg`, `.png` ou `.webp`).
O build as encontra sozinho (`src/lib/fotos.ts`), gera versões AVIF e WebP em vários tamanhos e troca a
ilustração provisória pela foto. Foto que faltar continua como ilustração, sem erro.

| Arquivo | Onde aparece | Formato ideal |
| --- | --- | --- |
| `perfil.jpg` | Avatar circular do topo (136 px) | Quadrado, rosto centralizado, mín. 600×600 |
| `slide-1.jpg` … `slide-4.jpg` | Slideshow do topo (no desktop, a metade esquerda da tela) | Horizontal ou 4:5, mín. 1600 px no lado maior |
| `sobre.jpg` | Foto secundária na folha "Conheça a Dra. Aline" | Horizontal 16:9, mín. 1200 px de largura |
| `espaco-1.jpg` | Galeria do Instituto Roma — Recepção | 4:3, mín. 900 px de largura |
| `espaco-2.jpg` | Galeria do Instituto Roma — Sala de Procedimentos | 4:3, mín. 900 px de largura |
| `espaco-3.jpg` | Galeria do Instituto Roma — Detalhes do Espaço | 4:3, mín. 900 px de largura |
| `banner-1.jpg` … `banner-4.jpg` *(opcional)* | Miniatura de cada um dos 4 banners | Vertical 3:4, mín. 400 px de largura |

Dicas:

- Prefira fotos com luz natural e tons claros: o topo recebe um degradê pérola por cima.
- Não precisa reduzir o tamanho antes: o Astro otimiza no build. Evite só arquivos acima de ~15 MB.
- Para trocar uma foto, substitua o arquivo mantendo o nome e rode `bun run build`.
- Os nomes não diferenciam maiúsculas (`Perfil.JPG` também funciona).
