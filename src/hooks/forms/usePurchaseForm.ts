import { stringfyPrice } from "@/lib/utils";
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

export type usePurchaseFormReturnType = ReturnType<typeof usePurchaseForm>

export function usePurchaseForm(options: FormOptions) {

  const lines = usePurchaseLineForm();
  const supplier = usePurchaseSupplierForm();
  const mode = options.mode;

  const totalCost = lines.totalCost;
  const tax = totalCost * 0.2;
  const totalCostWithTax = totalCost + tax;

  const save = async () => {
    const purchase = {
      lines: lines.lines,
      totalCost,
      totalCostWithTax,
      totalCostinLetters: stringfyPrice(totalCostWithTax),
      supplier: supplier.value
    }

    console.log("purchase info : ", purchase)
  }


  return {
    lines,
    supplier,
    mode,
    save,
  }
}
