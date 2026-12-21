export interface TimeRange {
  start: string; // 'HH:MM'
  end: string;   // 'HH:MM'
}

export interface StoreStatus {
  isOpen: boolean;
  label: string;
  detail: string;
}

const DAY_NAMES = [
  'domingo',
  'lunes',
  'martes',
  'miércoles',
  'jueves',
  'viernes',
  'sábado',
];

// Horarios oficiales de Topa Caserita (Google Maps, zona horaria Salta)
// Lunes: Cerrado | Mar-Sáb: 10:00–14:00 y 18:00–22:00 | Domingo: 10:00–14:00
const STORE_SCHEDULE: Record<number, TimeRange[]> = {
  0: [{ start: '10:00', end: '14:00' }],
  1: [],
  2: [{ start: '10:00', end: '14:00' }, { start: '18:00', end: '22:00' }],
  3: [{ start: '10:00', end: '14:00' }, { start: '18:00', end: '22:00' }],
  4: [{ start: '10:00', end: '14:00' }, { start: '18:00', end: '22:00' }],
  5: [{ start: '10:00', end: '14:00' }, { start: '18:00', end: '22:00' }],
  6: [{ start: '10:00', end: '14:00' }, { start: '18:00', end: '22:00' }],
};

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function getSaltaDayAndMinutes(date: Date): { dayIndex: number; minutes: number } {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Argentina/Salta',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const weekdayStr = parts.find((p) => p.type === 'weekday')?.value ?? 'Sun';
  const hourStr = parts.find((p) => p.type === 'hour')?.value ?? '0';
  const minStr = parts.find((p) => p.type === 'minute')?.value ?? '0';

  const map: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  const hour = Number(hourStr) === 24 ? 0 : Number(hourStr);
  const minute = Number(minStr);

  return {
    dayIndex: map[weekdayStr] ?? date.getDay(),
    minutes: hour * 60 + minute,
  };
}

export function getStoreStatus(now: Date = new Date()): StoreStatus {
  const { dayIndex, minutes } = getSaltaDayAndMinutes(now);
  const todayRanges = STORE_SCHEDULE[dayIndex] ?? [];

  for (const range of todayRanges) {
    const startMin = toMinutes(range.start);
    const endMin = toMinutes(range.end);
    if (minutes >= startMin && minutes < endMin) {
      return {
        isOpen: true,
        label: 'Abierto ahora',
        detail: `hasta las ${range.end} hs · Lacroze 810`,
      };
    }
  }

  const nextToday = todayRanges.find((r) => toMinutes(r.start) > minutes);
  if (nextToday) {
    return {
      isOpen: false,
      label: 'Cerrado ahora',
      detail: `Abre hoy de ${nextToday.start} a ${nextToday.end} hs`,
    };
  }

  for (let offset = 1; offset <= 7; offset++) {
    const nextDay = (dayIndex + offset) % 7;
    const ranges = STORE_SCHEDULE[nextDay];
    if (ranges && ranges.length > 0) {
      const first = ranges[0];
      const when = offset === 1 ? 'mañana' : `el ${DAY_NAMES[nextDay]}`;
      return {
        isOpen: false,
        label: 'Cerrado ahora',
        detail: `Abre ${when} de ${first.start} a ${first.end} hs`,
      };
    }
  }

  return {
    isOpen: false,
    label: 'Cerrado ahora',
    detail: 'Consultanos por WhatsApp',
  };
}
