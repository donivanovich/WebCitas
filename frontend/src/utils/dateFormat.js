import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.extend(customParseFormat);

export const AVAILABLE_HOURS = [
  '09',
  '10',
  '11',
  '12',
  '13',
  '14',
  '15',
  '16',
  '17',
  '18',
  '19',
  '20',
];

export function toApiDay(isoDate) {
  if (!isoDate) return '';
  const parsed = dayjs(isoDate, 'YYYY-MM-DD', true);
  return parsed.isValid() ? parsed.format('DD/MM/YYYY') : '';
}

export function toApiDateTime(isoDate, hour) {
  const day = toApiDay(isoDate);
  if (!day || !hour) return '';
  const cleanHour = String(hour).slice(0, 2).padStart(2, '0');
  return `${day} ${cleanHour}:00:00`;
}

export function toInputDate(apiDay) {
  if (!apiDay) return '';
  const parsed = dayjs(apiDay, 'DD/MM/YYYY', true);
  return parsed.isValid() ? parsed.format('YYYY-MM-DD') : '';
}

export function extractHour(apiDateTime) {
  const parsed = dayjs(apiDateTime, 'DD/MM/YYYY HH:00:00', true);
  return parsed.isValid() ? parsed.format('HH') : '';
}

export function formatReadableDate(apiDateTime) {
  const parsed = dayjs(apiDateTime, 'DD/MM/YYYY HH:00:00', true);
  return parsed.isValid() ? parsed.format('DD/MM/YYYY - HH:00') : apiDateTime;
}

export function getTodayInputDate() {
  return dayjs().format('YYYY-MM-DD');
}
