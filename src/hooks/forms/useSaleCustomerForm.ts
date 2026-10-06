import { useState } from "react";

export type CustomerType = {
  id: number
  name: string
  email: string
  company?: string
  phone?: string
  ice?: string
  mode: "empty" | "new" | "existing" | "anonymous"
}

function initialize(): CustomerType {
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

export type useSaleCustomerFormReturnType = ReturnType<typeof useSaleCustomerForm>;

export function useSaleCustomerForm() {
  const [customer, setCustomer] = useState<CustomerType>(initialize());

  const isEmpty = () => {
    return customer.mode === "empty"
  }
  const clear = () => {
    setCustomer(initialize());
  }

  const set = (payload: Partial<CustomerType>) => {
    setCustomer((prev) => ({ ...prev, ...payload }));
  }

  return {
    value: customer,
    clear: clear,
    set: set,
    isEmpty: isEmpty
  }
}
