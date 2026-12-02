/** Returns the calendar day (YYYY-MM-DD) that a timestamp belongs to. Used to bucket orders in reports. */
export function dayKey(iso: string): string {
  return new Date(iso).toISOString().slice(0, 10);
}

export function isValidIsoDate(value: string): boolean {
  return !Number.isNaN(Date.parse(value));
}
