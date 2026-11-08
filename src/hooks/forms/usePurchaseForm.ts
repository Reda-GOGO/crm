import { usePurchaseLineForm } from "./usePurchaseLineForm";
import { usePurchaseSupplierForm } from "./usePurchaseSupplierForm";


type FormOptions =
  | {
    mode: "create";
  }
  | {
    mode: "update";
    handle: string;
  };


export function usePurchaseForm({ options }: { options: FormOptions }) {

  const lines = usePurchaseLineForm();
  const supplier = usePurchaseSupplierForm();


  return {
    lines,
    supplier,
  }
}
