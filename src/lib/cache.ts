export interface CacheEntry<T> {
  value: T;
  storedAt: number;
}

export class TtlCache<T> {
  private readonly store = new Map<string, CacheEntry<T>>();

  constructor(private readonly ttlMs: number) {}

  get(key: string): T | undefined {
    const entry = this.store.get(key);
    if (!entry) return undefined;
    if (Date.now() - entry.storedAt > this.ttlMs) {
      this.store.delete(key);
      return undefined;
    }
    return entry.value;
  }

  peek(key: string): CacheEntry<T> | undefined {
    return this.store.get(key);
  }

  set(key: string, value: T): void {
    this.store.set(key, { value, storedAt: Date.now() });
  }

  async resolve(key: string, loader: () => Promise<T>): Promise<T> {
    const fresh = this.get(key);
    if (fresh !== undefined) return fresh;

    try {
      const value = await loader();
      this.set(key, value);
      return value;
    } catch (err) {
      const stale = this.peek(key);
      if (stale) return stale.value;
      throw err;
    }
  }
}
