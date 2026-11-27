import { formatCompactTimeAgo } from './index';
import { getItemUpdatedAt, getCollectionUpdatedAt } from 'utils/collections/index';

describe('formatCompactTimeAgo', () => {
  const now = 1_700_000_000_000;

  it('returns null for non-numeric inputs', () => {
    expect(formatCompactTimeAgo(null, now)).toBeNull();
    expect(formatCompactTimeAgo(undefined, now)).toBeNull();
    expect(formatCompactTimeAgo(NaN, now)).toBeNull();
  });

  it('formats compact units accurately', () => {
    expect(formatCompactTimeAgo(now - 10 * 1000, now)).toBe('now');
    expect(formatCompactTimeAgo(now - 5 * 60 * 1000, now)).toBe('5m');
    expect(formatCompactTimeAgo(now - 3 * 60 * 60 * 1000, now)).toBe('3h');
    expect(formatCompactTimeAgo(now - 7 * 24 * 60 * 60 * 1000, now)).toBe('7d');
    expect(formatCompactTimeAgo(now - 65 * 24 * 60 * 60 * 1000, now)).toBe('2mo');
    expect(formatCompactTimeAgo(now - 400 * 24 * 60 * 60 * 1000, now)).toBe('1y');
  });
});

describe('getItemUpdatedAt & getCollectionUpdatedAt', () => {
  it('computes recursive max updatedAt across folders and collections', () => {
    const collection = {
      updatedAt: 100,
      items: [
        {
          type: 'folder',
          updatedAt: 200,
          items: [
            { type: 'http-request', updatedAt: 500 },
            {
              type: 'folder',
              items: [{ type: 'http-request', updatedAt: 900 }]
            }
          ]
        },
        { type: 'http-request', updatedAt: 300 }
      ]
    };

    expect(getItemUpdatedAt(collection.items[1])).toBe(300);
    expect(getItemUpdatedAt(collection.items[0])).toBe(900);
    expect(getCollectionUpdatedAt(collection)).toBe(900);
  });
});
