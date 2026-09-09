import { useState } from "react";

export type CustomerType = {
  id?: string | number
  name: string
  email: string
  company?: string
  phone?: string
  ice?: string
  isNew?: boolean
  isAnonymous?: boolean
}

function initialize() {
  return {
    id: 0,
    name: "",
    email: "",
    company: "",
    phone: "",
    ice: "",
    isNew: true,
    isAnonymous: false,
  }
}

export function useSaleCustomerForm() {
  const [customer, setCustomer] = useState<CustomerType>(initialize());

  return {
    customer,
    setCustomer,
  }
}
