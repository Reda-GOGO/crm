import type { PurchaseItemPartial } from "@/types";
import { useState } from "react";

export function usePurchaseLineForm() {
  const [items, setItems] = useState<Map<number, PurchaseItemPartial>>(new Map());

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


  return {
    lines: items.values(),
    actions: {
      has,
      get,
      patch,
      clear,
    }
  }

}
