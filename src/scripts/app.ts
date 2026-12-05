/**
 * JavaScript leve da página (empacotado pelo Astro como módulo, sem dependências):
 * slideshow do topo, folhas deslizantes acessíveis e toast ao salvar o contato.
 */

const raiz = document.documentElement;
raiz.classList.remove('sem-js');
raiz.classList.add('com-js');

const movimentoReduzido = window.matchMedia('(prefers-reduced-motion: reduce)');
const desktop = window.matchMedia('(min-width: 860px)');

/* ------------------------------------------------------------------ */
/* Toast                                                               */
/* ------------------------------------------------------------------ */
const toast = document.getElementById('toast');
const toastTitulo = document.getElementById('toast-titulo');
const toastTexto = document.getElementById('toast-texto');
let toastTimer: number | undefined;

function mostrarToast(titulo: string, texto: string): void {
  if (!toast || !toastTitulo || !toastTexto) return;
  toastTitulo.textContent = titulo;
  toastTexto.textContent = texto;
  toast.classList.add('on');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('on'), 4200);
}

document.querySelectorAll<HTMLAnchorElement>('[data-vcf]').forEach((link) => {
  link.addEventListener('click', () => {
    // O download segue normalmente (atributo download); o toast só confirma.
    mostrarToast('Contato pronto', 'Abra o arquivo dra-aline-purita.vcf para salvar na agenda.');
  });
});

/* ------------------------------------------------------------------ */
/* Slideshow                                                           */
/* ------------------------------------------------------------------ */
const cenas = Array.from(document.querySelectorAll<HTMLElement>('.hero .cena'));
const pontos = Array.from(document.querySelectorAll<HTMLButtonElement>('.hero .pontos [data-slide]'));
const btnPausar = document.getElementById('pausar-slides') as HTMLButtonElement | null;
const legenda = document.getElementById('legenda-cena');
const INTERVALO = 5000;
let atual = 0;
let pausadoManual = false;
let timerSlide: number | undefined;

const ICONE_PAUSAR =
  '<svg viewBox="0 0 10 10" aria-hidden="true"><rect x="1.5" y="1" width="2.4" height="8" rx="0.8"></rect><rect x="6.1" y="1" width="2.4" height="8" rx="0.8"></rect></svg>';
const ICONE_RETOMAR =
  '<svg viewBox="0 0 10 10" aria-hidden="true"><polygon points="2,1 9,5 2,9"></polygon></svg>';

function atualizarBotaoPausa(): void {
  if (!btnPausar) return;
  btnPausar.setAttribute('aria-pressed', String(pausadoManual));
  const rotulo = pausadoManual ? 'Retomar troca de imagens' : 'Pausar troca de imagens';
  btnPausar.setAttribute('aria-label', rotulo);
  btnPausar.title = rotulo;
  btnPausar.innerHTML = pausadoManual ? ICONE_RETOMAR : ICONE_PAUSAR;
}

function irPara(indice: number): void {
  if (!cenas.length) return;
  cenas[atual]?.classList.remove('ativa');
  cenas[atual]?.setAttribute('aria-hidden', 'true');
  pontos[atual]?.setAttribute('aria-current', 'false');
  atual = (indice + cenas.length) % cenas.length;
  const cena = cenas[atual];
  cena?.classList.add('ativa');
  cena?.setAttribute('aria-hidden', 'false');
  pontos[atual]?.setAttribute('aria-current', 'true');
  if (legenda && cena?.dataset.legenda) legenda.textContent = cena.dataset.legenda;
}

function pararSlides(): void {
  window.clearInterval(timerSlide);
  timerSlide = undefined;
}

function iniciarSlides(): void {
  pararSlides();
  if (pausadoManual || movimentoReduzido.matches || cenas.length < 2 || document.hidden) return;
  timerSlide = window.setInterval(() => irPara(atual + 1), INTERVALO);
}

pontos.forEach((botao, i) => {
  botao.addEventListener('click', () => {
    irPara(i);
    iniciarSlides();
  });
});
btnPausar?.addEventListener('click', () => {
  pausadoManual = !pausadoManual;
  atualizarBotaoPausa();
  if (pausadoManual) pararSlides();
  else iniciarSlides();
});
document.addEventListener('visibilitychange', () => (document.hidden ? pararSlides() : iniciarSlides()));
movimentoReduzido.addEventListener('change', iniciarSlides);
atualizarBotaoPausa();
iniciarSlides();

/* ------------------------------------------------------------------ */
/* Folhas deslizantes (bottom sheets)                                  */
/* ------------------------------------------------------------------ */
const fundo = document.getElementById('fundo-modal');
const pagina = document.getElementById('pagina');
const folhas = new Map<string, HTMLElement>();
document.querySelectorAll<HTMLElement>('.sheet').forEach((s) => folhas.set(s.id, s));

const FOCAVEIS =
  'a[href], button:not([disabled]), summary, input, select, textarea, [tabindex]:not([tabindex="-1"])';

let aberta: HTMLElement | null = null;
let ultimoFoco: HTMLElement | null = null;

function abrir(id: string, opcoes: { empurrarHistorico: boolean; origem?: HTMLElement | null }): void {
  const folha = folhas.get(id);
  if (!folha) return;
  if (aberta === folha) return;
  if (aberta) fechar({ devolverFoco: false });

  ultimoFoco = opcoes.origem ?? (document.activeElement as HTMLElement | null);
  aberta = folha;
  const corpo = folha.querySelector<HTMLElement>('.sheet-corpo');
  if (corpo) corpo.scrollTop = 0;

  fundo?.classList.add('aberto');
  folha.classList.add('aberto');
  document.body.classList.add('travado');
  pagina?.setAttribute('inert', '');
  pagina?.setAttribute('aria-hidden', 'true');
  pararSlides();

  if (opcoes.empurrarHistorico && location.hash !== `#${id}`) {
    history.pushState({ folha: id }, '', `#${id}`);
  }
  window.setTimeout(() => folha.querySelector<HTMLElement>('.fechar')?.focus({ preventScroll: true }), 60);
}

function fechar(opcoes: { devolverFoco: boolean } = { devolverFoco: true }): void {
  if (!aberta) return;
  aberta.classList.remove('aberto');
  aberta.style.transform = '';
  fundo?.classList.remove('aberto');
  document.body.classList.remove('travado');
  pagina?.removeAttribute('inert');
  pagina?.removeAttribute('aria-hidden');
  aberta = null;
  iniciarSlides();
  if (opcoes.devolverFoco && ultimoFoco && document.contains(ultimoFoco)) {
    ultimoFoco.focus({ preventScroll: true });
  }
}

/** Fechamento pedido pela pessoa: desfaz o #hash sem deixar entrada extra no histórico. */
function fecharPeloUsuario(): void {
  if (!aberta) return;
  const estado = history.state as { folha?: string } | null;
  if (estado?.folha === aberta.id) {
    history.back(); // o popstate fecha a folha
    return;
  }
  fechar();
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
}

document.querySelectorAll<HTMLAnchorElement>('[data-abrir]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const id = link.dataset.abrir;
    if (!id || !folhas.has(id)) return;
    e.preventDefault();
    abrir(id, { empurrarHistorico: true, origem: link });
  });
});

document.querySelectorAll<HTMLElement>('[data-fechar]').forEach((botao) => {
  botao.addEventListener('click', (e) => {
    e.preventDefault();
    fecharPeloUsuario();
  });
  botao.addEventListener('keydown', (e) => {
    if (e.key === ' ') {
      e.preventDefault();
      fecharPeloUsuario();
    }
  });
});

fundo?.addEventListener('click', fecharPeloUsuario);

window.addEventListener('popstate', () => {
  const id = location.hash.slice(1);
  if (folhas.has(id)) abrir(id, { empurrarHistorico: false });
  else fechar();
});

document.addEventListener('keydown', (e) => {
  if (!aberta) return;
  if (e.key === 'Escape') {
    e.preventDefault();
    fecharPeloUsuario();
    return;
  }
  if (e.key !== 'Tab') return;
  const itens = Array.from(aberta.querySelectorAll<HTMLElement>(FOCAVEIS)).filter(
    (el) => el.offsetParent !== null || el === document.activeElement,
  );
  if (!itens.length) return;
  const primeiro = itens[0]!;
  const ultimo = itens[itens.length - 1]!;
  const ativo = document.activeElement;
  if (e.shiftKey && (ativo === primeiro || ativo === aberta)) {
    e.preventDefault();
    ultimo.focus();
  } else if (!e.shiftKey && (ativo === ultimo || !aberta.contains(ativo))) {
    e.preventDefault();
    primeiro.focus();
  }
});

/* Arrastar a alça para baixo fecha a folha (celular). */
folhas.forEach((folha) => {
  const alca = folha.querySelector<HTMLElement>('[data-alca]');
  if (!alca) return;
  let y0: number | null = null;
  let dy = 0;

  alca.addEventListener(
    'touchstart',
    (e) => {
      if (desktop.matches || !e.touches[0]) return;
      y0 = e.touches[0].clientY;
      dy = 0;
      folha.style.transition = 'none';
    },
    { passive: true },
  );
  alca.addEventListener(
    'touchmove',
    (e) => {
      if (y0 === null || !e.touches[0]) return;
      dy = Math.max(0, e.touches[0].clientY - y0);
      folha.style.transform = `translateY(${dy}px)`;
    },
    { passive: true },
  );
  const soltar = (): void => {
    if (y0 === null) return;
    folha.style.transition = '';
    folha.style.transform = '';
    const passou = dy > 90;
    y0 = null;
    dy = 0;
    if (passou) fecharPeloUsuario();
  };
  alca.addEventListener('touchend', soltar);
  alca.addEventListener('touchcancel', soltar);
});

/* Link direto (ex.: alinepurita.com.br/#onde-atende na bio do Instagram) abre a folha. */
const inicial = location.hash.slice(1);
if (folhas.has(inicial)) abrir(inicial, { empurrarHistorico: false });
