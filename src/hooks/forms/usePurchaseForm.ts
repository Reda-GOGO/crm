export function usePurchaseForm() {
  return {
    items: {
      items: [],
      actions: [],
    },
    supplier: {
      name: "",
      address: "",
      city: "",
      country: "",
      zip: "",
      phone: "",
      email: "",
    },
  };
}
