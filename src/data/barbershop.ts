export const BRAND = {
  name: 'Rafinha Barber Shop',
  segment: 'Barbearia',
  logoUrl: 'https://i.postimg.cc/bvCnrr1Y/logo-b.jpg',
  instagramHandle: '@rafinhaa_barbershop',
  instagramUrl: 'https://www.instagram.com/rafinhaa_barbershop/',
  address: 'Av. dos Guararapes, 920',
  mapsUrl: 'https://maps.app.goo.gl/rNHsX2YBRnBNz9Hs7',
  googleReviewUrl:
    'https://search.google.com/local/writereview?placeid=ChIJx7ZVyMPhqgcRmk8jl2tmxxY',
  whatsappDisplay: '(81) 8618-3201',
  whatsappBaseUrl: 'https://wa.me/558186183201',
  timezone: 'America/Sao_Paulo',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${BRAND.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export const GENERAL_BOOKING_URL = buildWhatsAppUrl(
  'Olá! Gostaria de consultar os horários disponíveis e agendar um atendimento na Rafinha Barber Shop.'
);

export type ServiceArtType = 'clipper' | 'combo' | 'razor' | 'trimmer';

export interface BarberService {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  whatsappMessage: string;
  artType: ServiceArtType;
}

export const SERVICES: BarberService[] = [
  {
    id: 'corte-masculino',
    number: '01',
    title: 'Corte Masculino',
    subtitle: 'Máquina, tesoura e degradê',
    description:
      'Do social clássico ao degradê navalhado, respeitando o caimento natural do cabelo e o formato do rosto com acabamento limpo.',
    details: ['Degradê e tesoura', 'Acabamento na navalha'],
    whatsappMessage:
      'Olá! Gostaria de consultar disponibilidade e agendar um Corte Masculino na Rafinha Barber Shop.',
    artType: 'clipper',
  },
  {
    id: 'combo-corte-barba',
    number: '02',
    title: 'Combo Corte + Barba',
    subtitle: 'Atendimento completo',
    description:
      'A combinação mais procurada da cadeira: corte sob medida e barba alinhada no mesmo atendimento para sair pronto para qualquer compromisso.',
    details: ['Corte completo', 'Alinhamento de barba'],
    whatsappMessage:
      'Olá! Gostaria de consultar disponibilidade e agendar um Combo Corte + Barba na Rafinha Barber Shop.',
    artType: 'combo',
  },
  {
    id: 'barba',
    number: '03',
    title: 'Barba',
    subtitle: 'Desenho e alinhamento',
    description:
      'Contorno definido na navalha, acerto de volume e acabamento limpo no pescoço e nas bochechas para manter a barba alinhada.',
    details: ['Contorno na navalha', 'Ajuste de volume'],
    whatsappMessage:
      'Olá! Gostaria de consultar disponibilidade e agendar o serviço de Barba na Rafinha Barber Shop.',
    artType: 'razor',
  },
  {
    id: 'acabamento-pezinho',
    number: '04',
    title: 'Acabamento / Pezinho',
    subtitle: 'Manutenção rápida',
    description:
      'Limpeza de nuca, costeletas e contornos para renovar o corte entre um atendimento e outro sem precisar mexer no comprimento.',
    details: ['Nuca e costeletas', 'Contorno limpo'],
    whatsappMessage:
      'Olá! Gostaria de consultar disponibilidade e agendar um Acabamento / Pezinho na Rafinha Barber Shop.',
    artType: 'trimmer',
  },
];

export interface DayScheduleRow {
  dayIndex: number; // 0 = Domingo, 1 = Segunda ... 6 = Sábado
  label: string;
  shortLabel: string;
  hours: string;
  note?: string;
  isClosed?: boolean;
}

export const WEEKLY_SCHEDULE: DayScheduleRow[] = [
  {
    dayIndex: 1,
    label: 'Segunda-feira',
    shortLabel: 'Seg',
    hours: 'Fechado',
    isClosed: true,
  },
  {
    dayIndex: 2,
    label: 'Terça-feira',
    shortLabel: 'Ter',
    hours: '09:00 – 12:00 · 14:00 – 19:00',
    note: 'Pausa 12h às 14h',
  },
  {
    dayIndex: 3,
    label: 'Quarta-feira',
    shortLabel: 'Qua',
    hours: '09:00 – 12:00 · 14:00 – 19:00',
    note: 'Pausa 12h às 14h',
  },
  {
    dayIndex: 4,
    label: 'Quinta-feira',
    shortLabel: 'Qui',
    hours: '09:00 – 12:00 · 14:00 – 19:00',
    note: 'Pausa 12h às 14h',
  },
  {
    dayIndex: 5,
    label: 'Sexta-feira',
    shortLabel: 'Sex',
    hours: '09:00 – 12:00 · 14:00 – 19:00',
    note: 'Pausa 12h às 14h',
  },
  {
    dayIndex: 6,
    label: 'Sábado',
    shortLabel: 'Sáb',
    hours: '09:00 – 18:00',
    note: 'Horário corrido',
  },
  {
    dayIndex: 0,
    label: 'Domingo',
    shortLabel: 'Dom',
    hours: '09:00 – 12:00',
    note: 'Manhã',
  },
];
