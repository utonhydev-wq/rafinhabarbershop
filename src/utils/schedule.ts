import { useEffect, useState } from 'react';
import { BRAND } from '../data/barbershop';

export interface LiveScheduleStatus {
  isOpen: boolean;
  isLunchBreak: boolean;
  headline: string;
  detail: string;
  shortLabel: string;
  cardHeading: string;
  cardCopy: string;
  dayIndex: number; // 0 = Sun, 1 = Mon, ..., 6 = Sat
  timeLabel: string; // HH:MM in America/Sao_Paulo
}

const OPEN_COPY =
  'Estamos em atendimento agora. Mande mensagem no WhatsApp e garanta seu horário.';
const CLOSED_COPY =
  'Volte no próximo turno ou já deixe seu horário reservado pelo WhatsApp.';

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

function getSaoPauloClock(now: Date): {
  dayIndex: number;
  hour: number;
  minute: number;
  timeLabel: string;
} {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: BRAND.timezone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekdayStr = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const rawHour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
  const hour = rawHour === 24 ? 0 : rawHour;
  const dayIndex = WEEKDAY_MAP[weekdayStr] ?? 1;

  const hh = String(hour).padStart(2, '0');
  const mm = String(minute).padStart(2, '0');

  return {
    dayIndex,
    hour,
    minute,
    timeLabel: `${hh}:${mm}`,
  };
}

export function evaluateScheduleStatus(now: Date = new Date()): LiveScheduleStatus {
  const { dayIndex, hour, minute, timeLabel } = getSaoPauloClock(now);
  const totalMinutes = hour * 60 + minute;

  // Segunda-feira (1): Fechado o dia todo
  if (dayIndex === 1) {
    return {
      isOpen: false,
      isLunchBreak: false,
      headline: 'Fechado no momento',
      detail: 'Abre terça-feira às 09h',
      shortLabel: 'Fechado',
      cardHeading: 'NO MOMENTO ESTAMOS FECHADOS',
      cardCopy: CLOSED_COPY,
      dayIndex,
      timeLabel,
    };
  }

  // Terça (2) a Sexta (5): 09:00-12:00 e 14:00-19:00
  if (dayIndex >= 2 && dayIndex <= 5) {
    if (totalMinutes < 9 * 60) {
      return {
        isOpen: false,
        isLunchBreak: false,
        headline: 'Fechado no momento',
        detail: 'Abre hoje às 09h',
        shortLabel: 'Fechado',
        cardHeading: 'NO MOMENTO ESTAMOS FECHADOS',
        cardCopy: CLOSED_COPY,
        dayIndex,
        timeLabel,
      };
    }

    if (totalMinutes >= 9 * 60 && totalMinutes < 12 * 60) {
      return {
        isOpen: true,
        isLunchBreak: false,
        headline: 'Aberto agora',
        detail: 'Fecha às 12h (pausa de almoço)',
        shortLabel: 'Aberto',
        cardHeading: 'PORTAS ABERTAS PARA ATENDIMENTO',
        cardCopy: OPEN_COPY,
        dayIndex,
        timeLabel,
      };
    }

    if (totalMinutes >= 12 * 60 && totalMinutes < 14 * 60) {
      return {
        isOpen: false,
        isLunchBreak: true,
        headline: 'Fechado no momento',
        detail: 'Pausa para almoço • Retorna às 14h',
        shortLabel: 'Almoço • 14h',
        cardHeading: 'PAUSA PARA ALMOÇO',
        cardCopy: CLOSED_COPY,
        dayIndex,
        timeLabel,
      };
    }

    if (totalMinutes >= 14 * 60 && totalMinutes < 19 * 60) {
      return {
        isOpen: true,
        isLunchBreak: false,
        headline: 'Aberto agora',
        detail: 'Fecha às 19h',
        shortLabel: 'Aberto',
        cardHeading: 'PORTAS ABERTAS PARA ATENDIMENTO',
        cardCopy: OPEN_COPY,
        dayIndex,
        timeLabel,
      };
    }

    // Após 19h (Terça a Quinta -> amanhã 09h; Sexta -> sábado 09h)
    return {
      isOpen: false,
      isLunchBreak: false,
      headline: 'Fechado no momento',
      detail: dayIndex === 5 ? 'Abre sábado às 09h' : 'Abre amanhã às 09h',
      shortLabel: 'Fechado',
      cardHeading: 'NO MOMENTO ESTAMOS FECHADOS',
      cardCopy: CLOSED_COPY,
      dayIndex,
      timeLabel,
    };
  }

  // Sábado (6): 09:00-18:00
  if (dayIndex === 6) {
    if (totalMinutes < 9 * 60) {
      return {
        isOpen: false,
        isLunchBreak: false,
        headline: 'Fechado no momento',
        detail: 'Abre hoje às 09h',
        shortLabel: 'Fechado',
        cardHeading: 'NO MOMENTO ESTAMOS FECHADOS',
        cardCopy: CLOSED_COPY,
        dayIndex,
        timeLabel,
      };
    }

    if (totalMinutes >= 9 * 60 && totalMinutes < 18 * 60) {
      return {
        isOpen: true,
        isLunchBreak: false,
        headline: 'Aberto agora',
        detail: 'Fecha às 18h',
        shortLabel: 'Aberto',
        cardHeading: 'PORTAS ABERTAS PARA ATENDIMENTO',
        cardCopy: OPEN_COPY,
        dayIndex,
        timeLabel,
      };
    }

    return {
      isOpen: false,
      isLunchBreak: false,
      headline: 'Fechado no momento',
      detail: 'Abre domingo às 09h',
      shortLabel: 'Fechado',
      cardHeading: 'NO MOMENTO ESTAMOS FECHADOS',
      cardCopy: CLOSED_COPY,
      dayIndex,
      timeLabel,
    };
  }

  // Domingo (0): 09:00-12:00
  if (totalMinutes < 9 * 60) {
    return {
      isOpen: false,
      isLunchBreak: false,
      headline: 'Fechado no momento',
      detail: 'Abre hoje às 09h',
      shortLabel: 'Fechado',
      cardHeading: 'NO MOMENTO ESTAMOS FECHADOS',
      cardCopy: CLOSED_COPY,
      dayIndex,
      timeLabel,
    };
  }

  if (totalMinutes >= 9 * 60 && totalMinutes < 12 * 60) {
    return {
      isOpen: true,
      isLunchBreak: false,
      headline: 'Aberto agora',
      detail: 'Fecha às 12h',
      shortLabel: 'Aberto',
      cardHeading: 'PORTAS ABERTAS PARA ATENDIMENTO',
      cardCopy: OPEN_COPY,
      dayIndex,
      timeLabel,
    };
  }

  return {
    isOpen: false,
    isLunchBreak: false,
    headline: 'Fechado no momento',
    detail: 'Abre terça-feira às 09h',
    shortLabel: 'Fechado',
    cardHeading: 'NO MOMENTO ESTAMOS FECHADOS',
    cardCopy: CLOSED_COPY,
    dayIndex,
    timeLabel,
  };
}

export function useLiveSchedule(): LiveScheduleStatus {
  const [status, setStatus] = useState<LiveScheduleStatus>(() =>
    evaluateScheduleStatus()
  );

  useEffect(() => {
    const refresh = () => setStatus(evaluateScheduleStatus());

    const intervalId = window.setInterval(refresh, 30_000);
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        refresh();
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return status;
}
