/** All money is held as integer cents. Never use floating point dollars. */

export function formatCents(cents: number): string {
  const sign = cents < 0 ? '-' : '';
  const abs = Math.abs(cents);
  return `${sign}$${Math.floor(abs / 100)}.${String(abs % 100).padStart(2, '0')}`;
}

/** percent of an amount, rounded half up to the nearest cent. */
export function percentOf(cents: number, percent: number): number {
  return Math.round((cents * percent) / 100);
}

/** basis points of an amount (100 bps = 1%), rounded half up to the nearest cent. */
export function bpsOf(cents: number, bps: number): number {
  return Math.round((cents * bps) / 10000);
}
