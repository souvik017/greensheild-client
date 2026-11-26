const START_MINUTES = 9 * 60;
const END_MINUTES = 20 * 60 + 30;

const pad = (value) => String(value).padStart(2, '0');

export const APPOINTMENT_TIME_SLOTS = Array.from(
  { length: (END_MINUTES - START_MINUTES) / 30 + 1 },
  (_, index) => {
    const minutes = START_MINUTES + index * 30;
    const hour24 = Math.floor(minutes / 60);
    const minute = minutes % 60;
    const meridiem = hour24 >= 12 ? 'PM' : 'AM';
    const hour12 = hour24 % 12 || 12;
    return {
      value: `${pad(hour24)}:${pad(minute)}`,
      label: `${pad(hour12)}:${pad(minute)} ${meridiem}`,
    };
  }
);

// Older appointments were saved as values such as "10:00 AM". Normalize those
// for the new 24-hour select values while keeping already-normalized times.
export const toAppointmentTimeValue = (value = '') => {
  const time = String(value).trim();
  const twentyFourHour = time.match(/^([01]\d|2[0-3]):([0-5]\d)$/);
  if (twentyFourHour) return `${twentyFourHour[1]}:${twentyFourHour[2]}`;

  const twelveHour = time.match(/^(0?[1-9]|1[0-2]):([0-5]\d)\s*(AM|PM)$/i);
  if (!twelveHour) return '';
  let hour = Number(twelveHour[1]) % 12;
  if (twelveHour[3].toUpperCase() === 'PM') hour += 12;
  return `${pad(hour)}:${twelveHour[2]}`;
};

export const formatAppointmentTime = (value = '') => {
  const normalized = toAppointmentTimeValue(value);
  const match = normalized.match(/^([01]\d|2[0-3]):([0-5]\d)$/);
  if (!match) return value || '—';
  const hour = Number(match[1]);
  return `${pad(hour % 12 || 12)}:${match[2]} ${hour >= 12 ? 'PM' : 'AM'}`;
};
