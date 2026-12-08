import {
  BRAND,
  GENERAL_BOOKING_URL,
  SERVICES,
  buildWhatsAppUrl,
} from '../data/barbershop';
import { evaluateScheduleStatus } from './schedule';

export type ChatActionKind = 'whatsapp' | 'maps' | 'instagram' | 'review';

export interface ChatActionButton {
  label: string;
  href: string;
  kind: ChatActionKind;
}

export interface ChatQuickReply {
  label: string;
  prompt: string;
}

export interface ChatAgentResponse {
  text: string;
  actions?: ChatActionButton[];
  quickReplies?: ChatQuickReply[];
  awaitingService?: boolean;
}

export const INITIAL_QUICK_REPLIES: ChatQuickReply[] = [
  { label: '✂️ Serviços', prompt: 'Quais são os serviços?' },
  {
    label: '⏱️ Horários e se está aberto',
    prompt: 'Está aberto agora? Quais os horários?',
  },
  { label: '📍 Onde fica', prompt: 'Onde fica a barbearia?' },
  { label: '📅 Quero agendar', prompt: 'Quero agendar um horário' },
  { label: '⭐ Avaliar no Google', prompt: 'Quero avaliar no Google' },
];

const SERVICE_BOOKING_CHIPS: ChatQuickReply[] = [
  { label: 'Corte Masculino', prompt: 'Quero agendar Corte Masculino' },
  { label: 'Combo Corte + Barba', prompt: 'Quero agendar Combo Corte + Barba' },
  { label: 'Barba', prompt: 'Quero agendar Barba' },
  {
    label: 'Acabamento / Pezinho',
    prompt: 'Quero agendar Acabamento / Pezinho',
  },
];

function normalizeText(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^\w\s:]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function hasAny(text: string, keywords: string[]): boolean {
  return keywords.some((kw) => {
    if (kw.includes(' ')) return text.includes(kw);
    const regex = new RegExp(`(^|\\s)${kw}(\\s|$)`);
    return regex.test(text);
  });
}

function detectRequestedService(normalized: string): string | null {
  const mentionsCut = hasAny(normalized, [
    'corte',
    'cortar',
    'cabelo',
    'degrade',
    'fade',
    'social',
    'navalhado',
    'maquina',
    'tesoura',
  ]);
  const mentionsBeard = hasAny(normalized, ['barba', 'bigode']);
  const mentionsCombo = hasAny(normalized, ['combo', 'completo']);
  const mentionsTrim = hasAny(normalized, [
    'pezinho',
    'pe',
    'acabamento',
    'nuca',
    'contorno',
    'costeleta',
  ]);

  if (mentionsCombo || (mentionsCut && mentionsBeard)) {
    return 'Combo Corte + Barba';
  }
  if (mentionsTrim && !mentionsCut && !mentionsBeard) {
    return 'Acabamento / Pezinho';
  }
  if (mentionsBeard && !mentionsCut) {
    return 'Barba';
  }
  if (mentionsCut) {
    return 'Corte Masculino';
  }
  return null;
}

function extractTimeHint(rawInput: string, normalized: string): string | null {
  const timeMatch = rawInput.match(/\b(\d{1,2})\s*(?:h|:)\s*(\d{2})?\b/i);
  const dayHints: string[] = [];

  if (hasAny(normalized, ['hoje'])) dayHints.push('hoje');
  else if (hasAny(normalized, ['amanha'])) dayHints.push('amanhã');
  else if (hasAny(normalized, ['terca'])) dayHints.push('terça-feira');
  else if (hasAny(normalized, ['quarta'])) dayHints.push('quarta-feira');
  else if (hasAny(normalized, ['quinta'])) dayHints.push('quinta-feira');
  else if (hasAny(normalized, ['sexta'])) dayHints.push('sexta-feira');
  else if (hasAny(normalized, ['sabado', 'sab'])) dayHints.push('sábado');
  else if (hasAny(normalized, ['domingo', 'dom'])) dayHints.push('domingo');

  if (hasAny(normalized, ['manha'])) dayHints.push('de manhã');
  else if (hasAny(normalized, ['tarde'])) dayHints.push('à tarde');

  if (timeMatch) {
    const hour = timeMatch[1];
    const min = timeMatch[2] ? `:${timeMatch[2]}` : 'h';
    dayHints.push(`às ${hour}${min}`);
  }

  return dayHints.length > 0 ? dayHints.join(' ') : null;
}

export function generateWelcomeMessage(): ChatAgentResponse {
  const status = evaluateScheduleStatus();
  const statusLine = status.isOpen
    ? `Estamos abertos agora (${status.detail}).`
    : `No momento estamos fechados (${status.detail}).`;

  return {
    text: `Fala! Bem-vindo ao atendimento rápido da ${BRAND.name}. ${statusLine}\n\nComo posso te ajudar hoje?`,
    quickReplies: INITIAL_QUICK_REPLIES,
  };
}

export function generateAgentReply(
  rawInput: string,
  context: { awaitingService?: boolean } = {}
): ChatAgentResponse {
  const trimmed = rawInput.trim();
  const normalized = normalizeText(trimmed);
  const status = evaluateScheduleStatus();

  if (!normalized) {
    return {
      text: 'Pode digitar sua dúvida ou tocar em uma das opções abaixo.',
      quickReplies: INITIAL_QUICK_REPLIES,
    };
  }

  const detectedService = detectRequestedService(normalized);
  const timeHint = extractTimeHint(trimmed, normalized);

  const isBookingIntent =
    context.awaitingService ||
    hasAny(normalized, [
      'agendar',
      'agenda',
      'marcar',
      'reservar',
      'reserva',
      'vaga',
      'vagas',
      'horario livre',
      'disponivel',
      'disponibilidade',
      'quero cortar',
      'fazer barba',
      'fazer a barba',
      'quero fazer',
      'encai',
      'encaixe',
      'atendimento hoje',
    ]) ||
    (Boolean(detectedService) && Boolean(timeHint));

  const isPriceIntent = hasAny(normalized, [
    'preco',
    'precos',
    'valor',
    'valores',
    'quanto',
    'qto',
    'custa',
    'tabela',
    'pix',
    'cartao',
    'pagamento',
  ]);

  const isHoursIntent = hasAny(normalized, [
    'aberto',
    'aberta',
    'abertos',
    'fechado',
    'fechada',
    'fechados',
    'horario',
    'horarios',
    'funciona',
    'funcionamento',
    'abre',
    'fecha',
    'almoco',
    'pausa',
    'intervalo',
    'segunda',
    'terca',
    'quarta',
    'quinta',
    'sexta',
    'sabado',
    'domingo',
    'que horas',
  ]);

  const isLocationIntent = hasAny(normalized, [
    'onde',
    'fica',
    'endereco',
    'end',
    'local',
    'localizacao',
    'mapa',
    'maps',
    'rota',
    'como chegar',
    'chegar',
    'guararapes',
    'rua',
    'avenida',
  ]);

  const isReviewIntent = hasAny(normalized, [
    'avaliar',
    'avaliacao',
    'avaliacoes',
    'google',
    'estrela',
    'estrelas',
    'nota',
    'review',
    'recomendar',
  ]);

  const isInstagramIntent = hasAny(normalized, [
    'instagram',
    'insta',
    'ig',
    'fotos',
    'perfil',
    'rede social',
    'redes',
  ]);

  const isServicesIntent =
    hasAny(normalized, [
      'servico',
      'servicos',
      'sobrancelha',
      'o que fazem',
      'fazem',
      'trabalham',
    ]) || Boolean(detectedService);

  const isContactIntent = hasAny(normalized, [
    'whatsapp',
    'whats',
    'wpp',
    'zap',
    'telefone',
    'numero',
    'contato',
    'falar',
    'rafinha',
  ]);

  const isGreeting = hasAny(normalized, [
    'oi',
    'ola',
    'eae',
    'eai',
    'fala',
    'salve',
    'bom dia',
    'boa tarde',
    'boa noite',
    'tudo bem',
    'opa',
  ]);

  const isThanks = hasAny(normalized, [
    'obrigado',
    'obrigada',
    'valeu',
    'vlw',
    'brigado',
    'tmj',
    'show',
    'beleza',
    'blz',
  ]);

  // 1. Booking flow (highest conversion priority when intent is clear)
  if (isBookingIntent && !isPriceIntent) {
    if (detectedService) {
      const whenPart = timeHint ? ` (${timeHint})` : '';
      const message = `Olá! Gostaria de consultar disponibilidade e agendar ${detectedService}${whenPart} na ${BRAND.name}.`;

      return {
        text: `Perfeito! Já deixei a mensagem pronta para você confirmar ${detectedService}${whenPart} direto no WhatsApp da ${BRAND.name}.`,
        actions: [
          {
            label: `Agendar ${detectedService} no WhatsApp`,
            href: buildWhatsAppUrl(message),
            kind: 'whatsapp',
          },
        ],
        quickReplies: [
          { label: '⏱️ Ver horários', prompt: 'Quais os horários?' },
          { label: '📍 Onde fica', prompt: 'Onde fica a barbearia?' },
        ],
      };
    }

    if (timeHint) {
      const message = `Olá! Gostaria de verificar se há vaga ${timeHint} na ${BRAND.name}.`;
      return {
        text: `Para conferir vaga ${timeHint}, fale direto no WhatsApp ou escolha abaixo qual serviço você pretende fazer:`,
        actions: [
          {
            label: 'Consultar vaga no WhatsApp',
            href: buildWhatsAppUrl(message),
            kind: 'whatsapp',
          },
        ],
        quickReplies: SERVICE_BOOKING_CHIPS,
        awaitingService: true,
      };
    }

    return {
      text: 'Qual serviço você quer agendar? Toque em uma opção abaixo ou fale direto no WhatsApp:',
      quickReplies: SERVICE_BOOKING_CHIPS,
      actions: [
        {
          label: 'Agendar direto no WhatsApp',
          href: GENERAL_BOOKING_URL,
          kind: 'whatsapp',
        },
      ],
      awaitingService: true,
    };
  }

  // 2. Operating hours & real-time status (America/Sao_Paulo)
  if (isHoursIntent && !isLocationIntent && !isPriceIntent) {
    let specificNote = '';
    if (hasAny(normalized, ['segunda'])) {
      specificNote = 'Na segunda-feira a barbearia fica fechada.\n\n';
    } else if (hasAny(normalized, ['almoco', 'pausa', 'intervalo'])) {
      specificNote =
        'De terça a sexta temos pausa de almoço das 12h às 14h.\n\n';
    } else if (hasAny(normalized, ['sabado', 'sab'])) {
      specificNote = 'No sábado funcionamos direto das 09h às 18h.\n\n';
    } else if (hasAny(normalized, ['domingo', 'dom'])) {
      specificNote = 'No domingo atendemos das 09h às 12h.\n\n';
    }

    const liveBanner = status.isOpen
      ? `Agora (${status.timeLabel} Recife/BRT): Aberto agora · ${status.detail}.`
      : `Agora (${status.timeLabel} Recife/BRT): Fechado no momento · ${status.detail}.`;

    const fullSchedule = [
      '• Terça a Sexta: 09h às 12h e 14h às 19h (almoço 12h–14h)',
      '• Sábado: 09h às 18h',
      '• Domingo: 09h às 12h',
      '• Segunda-feira: Fechado',
    ].join('\n');

    return {
      text: `${specificNote}${liveBanner}\n\n${fullSchedule}`,
      actions: [
        {
          label: 'Consultar horário no WhatsApp',
          href: GENERAL_BOOKING_URL,
          kind: 'whatsapp',
        },
      ],
      quickReplies: [
        { label: '📅 Quero agendar', prompt: 'Quero agendar um horário' },
        { label: '📍 Onde fica', prompt: 'Onde fica a barbearia?' },
      ],
    };
  }

  // 3. Prices & Services (zero invented prices)
  if (isPriceIntent || isServicesIntent) {
    const servicesList = SERVICES.map((s) => `• ${s.title} (${s.subtitle})`).join(
      '\n'
    );

    const specificInquiry = detectedService
      ? `Olá! Gostaria de saber o valor e horários disponíveis para ${detectedService} na ${BRAND.name}.`
      : hasAny(normalized, ['sobrancelha'])
        ? `Olá! Gostaria de consultar valores e disponibilidade (incluindo sobrancelha) na ${BRAND.name}.`
        : `Olá! Gostaria de consultar os valores atualizados e horários disponíveis na ${BRAND.name}.`;

    const intro = isPriceIntent
      ? 'Não exibimos tabela fixa aqui para garantir sempre o valor atualizado direto com a barbearia. Confira nossos atendimentos:'
      : `Na ${BRAND.name}, trabalhamos com os seguintes atendimentos:`;

    const outro = isPriceIntent
      ? 'Toque no botão abaixo para confirmar valores e disponibilidade no WhatsApp:'
      : 'Para consultar valores ou reservar sua cadeira, é só chamar no WhatsApp:';

    return {
      text: `${intro}\n\n${servicesList}\n\n${outro}`,
      actions: [
        {
          label: detectedService
            ? `Consultar ${detectedService} no WhatsApp`
            : 'Consultar valores no WhatsApp',
          href: buildWhatsAppUrl(specificInquiry),
          kind: 'whatsapp',
        },
      ],
      quickReplies: SERVICE_BOOKING_CHIPS,
    };
  }

  // 4. Location & Directions
  if (isLocationIntent) {
    return {
      text: `Estamos na ${BRAND.address}. Toque abaixo para abrir a rota exata no Google Maps até a porta da ${BRAND.name}:`,
      actions: [
        {
          label: 'Abrir rota no Google Maps',
          href: BRAND.mapsUrl,
          kind: 'maps',
        },
      ],
      quickReplies: [
        { label: '⏱️ Ver horários', prompt: 'Está aberto agora?' },
        { label: '📅 Quero agendar', prompt: 'Quero agendar um horário' },
      ],
    };
  }

  // 5. Google Review
  if (isReviewIntent) {
    return {
      text: `Sua avaliação no Google fortalece muito a ${BRAND.name} e leva menos de 1 minuto. Toque abaixo para avaliar:`,
      actions: [
        {
          label: 'Avaliar no Google agora',
          href: BRAND.googleReviewUrl,
          kind: 'review',
        },
      ],
      quickReplies: [
        { label: '📅 Novo agendamento', prompt: 'Quero agendar um horário' },
        { label: '✂️ Serviços', prompt: 'Quais são os serviços?' },
      ],
    };
  }

  // 6. Instagram
  if (isInstagramIntent) {
    return {
      text: `Acompanhe nossos cortes e o dia a dia no Instagram oficial: ${BRAND.instagramHandle}.`,
      actions: [
        {
          label: `Abrir ${BRAND.instagramHandle}`,
          href: BRAND.instagramUrl,
          kind: 'instagram',
        },
      ],
      quickReplies: [
        { label: '📅 Quero agendar', prompt: 'Quero agendar um horário' },
        { label: '📍 Onde fica', prompt: 'Onde fica a barbearia?' },
      ],
    };
  }

  // 7. Direct Contact / WhatsApp
  if (isContactIntent) {
    return {
      text: `Nosso WhatsApp oficial é ${BRAND.whatsappDisplay}. Pode mandar mensagem direto pelo botão abaixo:`,
      actions: [
        {
          label: `Falar no WhatsApp ${BRAND.whatsappDisplay}`,
          href: GENERAL_BOOKING_URL,
          kind: 'whatsapp',
        },
      ],
      quickReplies: [
        { label: '⏱️ Horários', prompt: 'Quais os horários?' },
        { label: '📍 Onde fica', prompt: 'Onde fica a barbearia?' },
      ],
    };
  }

  // 8. Greetings
  if (isGreeting) {
    const liveHint = status.isOpen
      ? `Estamos abertos agora (${status.detail}).`
      : `No momento estamos fechados (${status.detail}).`;
    return {
      text: `Opa, tudo certo! ${liveHint} Escolha uma opção abaixo ou me diga o que precisa:`,
      quickReplies: INITIAL_QUICK_REPLIES,
    };
  }

  // 9. Thanks / Closing
  if (isThanks) {
    return {
      text: `Por nada! Quando quiser garantir seu horário na ${BRAND.name}, é só chamar por aqui ou no WhatsApp.`,
      actions: [
        {
          label: 'Agendar no WhatsApp',
          href: GENERAL_BOOKING_URL,
          kind: 'whatsapp',
        },
      ],
    };
  }

  // 10. Polite, direct fallback carrying user's exact question into WhatsApp
  const fallbackMessage = `Olá! Vim pelo site da ${BRAND.name} e gostaria de tirar uma dúvida: "${trimmed}"`;

  return {
    text: `Essa dúvida específica o Rafinha responde mais rápido direto no WhatsApp. Já deixei sua mensagem pronta abaixo — é só enviar:`,
    actions: [
      {
        label: 'Enviar dúvida no WhatsApp',
        href: buildWhatsAppUrl(fallbackMessage),
        kind: 'whatsapp',
      },
    ],
    quickReplies: INITIAL_QUICK_REPLIES,
  };
}
