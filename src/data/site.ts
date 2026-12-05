/**
 * Fonte única de verdade do site. Todos os dados abaixo foram confirmados por Jonas
 * em 05/12/2026 (ver CHECKLIST-ALINE.md). Para mudar um texto, mude aqui.
 */

const WHATSAPP_NUMERO = '5514996192353';
const WHATSAPP_MENSAGEM =
  'Olá! Vim pelo site e gostaria de agendar uma avaliação com a Dra. Aline.';

export const site = {
  url: 'https://alinepurita.com.br',
  titulo: 'Dra. Aline Purita · Estética Biocelular · Jaú/SP',
  descricao:
    'Dra. Aline Purita, Enfermeira Esteticista (COREN-SP 369451) em Jaú/SP. Estética biocelular, preenchimento facial, ultrassom microfocado, bioestimuladores de colágeno e protocolos personalizados no Instituto Roma.',
  ogImagem: '/og-image.png',
  ogImagemAlt: 'Dra. Aline Purita · Estética Biocelular · Jaú/SP',
  locale: 'pt_BR',
  corTema: '#FFF8F7',
} as const;

export const pessoa = {
  nome: 'Dra. Aline Purita',
  prenome: 'Aline',
  sobrenome: 'Purita',
  tratamento: 'Dra.',
  subtitulo: 'Estética Biocelular',
  profissao: 'Enfermeira Esteticista',
  registro: 'COREN-SP 369451',
  /** Linha de identificação profissional exibida no topo e no rodapé (COFEN). */
  identificacao: 'Enfermeira Esteticista · COREN-SP 369451',
  cargoVcard: 'Enfermeira Esteticista - Estética Biocelular',
} as const;

export const contato = {
  telefoneExibicao: '(14) 99619-2353',
  telefoneE164: '+5514996192353',
  telefoneLink: 'tel:+5514996192353',
  whatsappNumero: WHATSAPP_NUMERO,
  whatsappMensagem: WHATSAPP_MENSAGEM,
  whatsappLink: `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(WHATSAPP_MENSAGEM)}`,
  grupoVipLink: 'https://chat.whatsapp.com/L5vrZrluJVg2ueRPeT5VAm?s=sw&p=i&iam=2',
  instagramUsuario: '@draalinepurita',
  instagramLink: 'https://www.instagram.com/draalinepurita/',
  email: 'draalinepurita@gmail.com',
  emailLink: 'mailto:draalinepurita@gmail.com',
  vcfCaminho: '/dra-aline-purita.vcf',
  vcfArquivo: 'dra-aline-purita.vcf',
} as const;

export const local = {
  nome: 'Instituto Roma',
  rua: 'Rua Bento Manoel, 414',
  bairro: 'Centro',
  cidade: 'Jaú',
  uf: 'SP',
  cep: '17201-130',
  pais: 'BR',
  enderecoLinha: 'Rua Bento Manoel, 414 – Centro, Jaú/SP · CEP 17201-130',
  mapsLink: 'https://share.google/zhQwTUMa9fKwvTzto',
  wazeLink:
    'https://waze.com/ul?q=Rua%20Bento%20Manoel%2C%20414%2C%20Centro%2C%20Ja%C3%BA%2C%20SP%2C%2017201-130&navigate=yes',
  horarios: [{ dias: 'Segunda a Sexta', horas: '08h às 18h' }],
  /** Formato schema.org (JSON-LD). */
  horariosSchema: [
    {
      dias: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      abre: '08:00',
      fecha: '18:00',
    },
  ],
} as const;

export type IconeProcedimento =
  | 'rosto'
  | 'ondas'
  | 'gota'
  | 'brilho'
  | 'suave'
  | 'espuma'
  | 'prancheta';

export interface Procedimento {
  nome: string;
  detalhe?: string;
  descricao: string;
  icone: IconeProcedimento;
}

export const procedimentos: Procedimento[] = [
  {
    nome: 'Preenchimento Facial',
    detalhe: 'Estruturação Facial',
    descricao:
      'Reposição de volume em pontos estratégicos para devolver estrutura e contorno, respeitando a anatomia de cada rosto.',
    icone: 'rosto',
  },
  {
    nome: 'Ultrassom Microfocado',
    descricao:
      'Energia de ultrassom focada em camadas profundas da pele, que estimula a produção natural de colágeno, sem cortes.',
    icone: 'ondas',
  },
  {
    nome: 'Regeneração de Pele com Peptídeos',
    detalhe: 'Microagulhamento',
    descricao:
      'Microperfurações controladas associadas a peptídeos para estimular a renovação e a qualidade da pele.',
    icone: 'gota',
  },
  {
    nome: 'Bioestimuladores de Colágeno',
    descricao:
      'Substâncias que estimulam o próprio organismo a produzir colágeno, de forma gradual e progressiva.',
    icone: 'brilho',
  },
  {
    nome: 'Toxina Botulínica',
    descricao:
      'Aplicação precisa para suavizar linhas de expressão, preservando a naturalidade dos movimentos do rosto.',
    icone: 'suave',
  },
  {
    nome: 'Tratamento de Manchas e Melasma',
    descricao:
      'Protocolos focados no controle de manchas e melasma, buscando uniformizar o tom e cuidar da saúde da pele a longo prazo.',
    icone: 'gota',
  },
  {
    nome: 'Peelings Clareadores e de Retração',
    descricao:
      'Renovação celular controlada com ativos clareadores e estímulo à firmeza, indicada conforme a necessidade de cada pele.',
    icone: 'brilho',
  },
  {
    nome: 'Limpeza de Pele',
    detalhe: 'Tradicional, Clareadora e Rejuvenescedora',
    descricao:
      'Higienização profunda com opções de limpeza de pele clareadora e limpeza de pele rejuvenescedora com toxina botulínica.',
    icone: 'espuma',
  },
  {
    nome: 'Protocolos Personalizados',
    descricao:
      'Combinação de técnicas planejada a partir da sua avaliação, dos seus objetivos e do tempo da sua pele.',
    icone: 'prancheta',
  },
];

export const notaAvaliacao =
  'Indicação, número de sessões e resultados variam de pessoa para pessoa e dependem de avaliação individualizada presencial.';

export const sobre = {
  introducao:
    'Dedicada à estética biocelular, a Dra. Aline une formação sólida e olhar atento a cada pele, para que se note a sua beleza descansada, e não o procedimento.',
  atendimentos: '+1.300',
  formacao: [
    'Estética Regenerativa',
    'Harmonização Facial',
    'Cosmetologia',
    'Medicina Ortomolecular',
  ],
  formacaoResumo:
    'Pós-graduada em estética regenerativa, harmonização facial, cosmetologia e medicina ortomolecular.',
  filosofia: [
    {
      titulo: 'Naturalidade',
      texto: 'Resultados que respeitam os seus traços e a sua expressão.',
    },
    {
      titulo: 'Saúde da pele a longo prazo',
      texto: 'Cuidado pensado para a pele de hoje e dos próximos anos.',
    },
    {
      titulo: 'Protocolos de alta performance',
      texto: 'Técnicas atuais combinadas com critério, a partir da avaliação.',
    },
  ],
  galeria: [
    { foto: 'espaco-1', legenda: 'Recepção' },
    { foto: 'espaco-2', legenda: 'Sala de Procedimentos' },
    { foto: 'espaco-3', legenda: 'Detalhes do Espaço' },
  ],
} as const;

export const faq = [
  {
    pergunta: 'Como funciona a primeira avaliação?',
    resposta:
      'Ela tem duração de 2 horas, com anamnese completa e indicação personalizada de todos os procedimentos para você.',
  },
  {
    pergunta: 'Os procedimentos deixam aspecto artificial?',
    resposta:
      'A naturalidade está sempre em primeiro lugar. Cada protocolo é planejado de forma individualizada para respeitar seus traços e sua expressão.',
  },
  {
    pergunta: 'Como agendar e quais formas de pagamento são aceitas?',
    resposta:
      'O agendamento é feito pelo WhatsApp. O pagamento pode ser em dinheiro, Pix ou cartão de crédito.',
  },
] as const;

/** Legendas do slideshow (aparecem no cartão de vidro do desktop). */
export const slides = [
  { foto: 'slide-1', legenda: 'Luz natural e acolhimento' },
  { foto: 'slide-2', legenda: 'Textura e regeneração da pele' },
  { foto: 'slide-3', legenda: 'Calma, cuidado e descanso' },
  { foto: 'slide-4', legenda: 'Naturalidade em cada detalhe' },
] as const;

export type FolhaId = 'procedimentos' | 'sobre' | 'onde-atende' | 'duvidas';

export interface Banner {
  folha: FolhaId;
  eyebrow: string;
  titulo: string;
  linha: string;
  /** Foto opcional da miniatura (src/assets/fotos/banner-N.jpg); sem ela, ilustração. */
  foto: string;
  placeholder: 'banner-procedimentos' | 'banner-sobre' | 'banner-local' | 'banner-faq';
  fundo: 'rose' | 'areia' | 'nude' | 'perola';
}

export const banners: Banner[] = [
  {
    folha: 'procedimentos',
    eyebrow: 'Tratamentos',
    titulo: 'Procedimentos & Estética Biocelular',
    linha: 'Preenchimento, ultrassom, melasma, peelings, limpeza e mais',
    foto: 'banner-1',
    placeholder: 'banner-procedimentos',
    fundo: 'rose',
  },
  {
    folha: 'sobre',
    eyebrow: 'A profissional',
    titulo: 'Conheça a Dra. Aline',
    linha: '+1.300 atendimentos · Formação e consultório',
    foto: 'banner-2',
    placeholder: 'banner-sobre',
    fundo: 'areia',
  },
  {
    folha: 'onde-atende',
    eyebrow: 'Visite',
    titulo: 'Onde Atende',
    linha: 'Centro, Jaú/SP · Maps, Waze e salvar contato',
    foto: 'banner-3',
    placeholder: 'banner-local',
    fundo: 'nude',
  },
  {
    folha: 'duvidas',
    eyebrow: 'Dúvidas',
    titulo: 'Perguntas Frequentes & Avaliação',
    linha: 'Primeira avaliação, naturalidade e formas de pagamento',
    foto: 'banner-4',
    placeholder: 'banner-faq',
    fundo: 'perola',
  },
];
