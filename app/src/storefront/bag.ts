import { products, type Product } from "./catalog";

export type BagLine = { id: string; product: Product; size: string; quantity: number };
const storageKey = "miziara-bag";

export function readBag(): BagLine[] {
  try {
    const raw = JSON.parse(sessionStorage.getItem(storageKey) ?? "[]") as unknown;
    if (!Array.isArray(raw)) return [];
    const bag = new Map<string, BagLine>();
    for (const item of raw) {
      if (!item || typeof item.size !== "string" || !Number.isSafeInteger(item.quantity) || item.quantity < 1) continue;
      const product = products.find(({ id }) => id === item.productId);
      if (!product?.sizes.includes(item.size)) continue;
      const id = `${product.id}-${item.size}`;
      bag.set(id, { id, product, size: item.size, quantity: item.quantity });
    }
    return [...bag.values()];
  } catch {
    return [];
  }
}

export function saveBag(bag: BagLine[]) {
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(
      bag.map(({ product, size, quantity }) => ({ productId: product.id, size, quantity })),
    ));
  } catch {
    // A sacola continua disponível nesta página se o armazenamento estiver bloqueado.
  }
}
