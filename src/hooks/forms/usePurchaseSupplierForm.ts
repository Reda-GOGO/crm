import { useState } from "react";

export type SupplierType = {
  id: number
  name: string
  email: string
  company?: string
  phone?: string
  ice?: string
  mode: "empty" | "new" | "existing" | "anonymous"
}

function initialize(): SupplierType {
  return {
    id: 0,
    name: "",
    email: "",
    company: "",
    phone: "",
    ice: "",
    mode: "empty",
  }
}

export type usePurchaseSupplierFormReturnType = ReturnType<typeof usePurchaseSupplierForm>;

export function usePurchaseSupplierForm() {
  const [supplier, setSupplier] = useState<SupplierType>(initialize());

  const isEmpty = () => {
    return supplier.mode === "empty"
  }
  const clear = () => {
    setSupplier(initialize());
  }

  const set = (payload: Partial<SupplierType>) => {
    setSupplier((prev) => ({ ...prev, ...payload }));
  }

  return {
    value: supplier,
    clear: clear,
    set: set,
    isEmpty: isEmpty
  }
}
