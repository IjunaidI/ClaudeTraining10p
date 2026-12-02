import { describe, expect, it } from 'vitest';
import { paginate } from '../src/lib/pagination';

const items = Array.from({ length: 20 }, (_, i) => i + 1);

describe('paginate', () => {
  it('returns the first page', () => {
    const page = paginate(items, 1, 10);
    expect(page.items).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    expect(page.totalPages).toBe(2);
  });

  it('returns the second page', () => {
    expect(paginate(items, 2, 10).items[0]).toBe(11);
  });

  it('clamps out-of-range pages', () => {
    expect(paginate(items, 99, 10).page).toBe(2);
    expect(paginate(items, 0, 10).page).toBe(1);
  });
});
