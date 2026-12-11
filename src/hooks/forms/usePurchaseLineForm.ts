import type { Product, PurchaseItemPartial } from "@/types";
import { useState } from "react";

export type usePurchaseLineType = ReturnType<typeof usePurchaseLineForm>

export function usePurchaseLineForm() {
  const [items, setItems] = useState<Map<number, PurchaseItemPartial>>(new Map());


  const toggle = (product: Product) => {
    setItems(prev => {
      const next = new Map(prev);

      if (next.has(product.id)) {
        next.delete(product.id);
      } else {
        next.set(product.id, createItem(product));
      }

      return next;
    });
  };

  const patch = (productId: number, patch: PurchaseItemPartial) => {
    setItems(prev => {
      const next = new Map(prev);

      const current = next.get(productId);
      if (!current) return prev;

      next.set(productId, {
        ...current,
        ...patch,
      });

      return next;
    });
  };


  const get = (productId: number) => {
    return items.get(productId);
  }


  const has = (productId: number) => items.has(productId);
  const clear = () => setItems(new Map());

  const totalCost = Array.from(items.values()).reduce((acc, item) => acc + item.totalCost!, 0);

  return {
    lines: Array.from(items.values()),
    totalCost,
    actions: {
      has,
      get,
      toggle,
      patch,
      clear,
    }
  }

}


function createItem(product: Product): PurchaseItemPartial {
  const base = product.units?.find((u) => u.isBase)


  return {
    product: product,
    productId: product.id,

    quantity: 1,
    cost: product.cost,
    totalCost: product.cost,

    unit: base!.name,
    Unit: base!,
    UnitId: base!.id,

    createdAt: new Date(),
    updatedAt: new Date(),
    archived: false,

  }
}
