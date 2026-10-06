import type { Sale, SaleItemFull } from "@/types";
import { useSaleLineForm } from "./useSaleItemForm";
import { useSaleCustomerForm, type CustomerType } from "./useSaleCustomerForm";
import { useSaleActivityForm } from "./useSaleActivityForm";
import { stringfyPrice } from "@/lib/utils";

export type SaleItemPartial = Partial<SaleItemFull>;

type SaleForm = Sale & {
  sellingItems: SaleItemPartial[];
  customer: CustomerType;
};


export type useSaleFormReturnType = ReturnType<typeof useSaleForm>;

type FormOptions =
  | {
    mode: "create";
  }
  | {
    mode: "update";
    handle: string;
  };


export function useSaleForm(options: FormOptions) {
  const lines = useSaleLineForm();
  const customer = useSaleCustomerForm();
  const activity = useSaleActivityForm();
  const mode = options.mode;

  const totalAmount = lines.totalAmount;
  const tax = totalAmount * 0.2;
  const totalAmountWithTax = totalAmount + tax;
  const profit = lines.totalProfit;


  const save = async () => {

    const sale: Partial<SaleForm> = {

      profit,
      tax,

      sellingItems: lines.items,

      totalAmount: totalAmount,
      totalAmountWithTax: totalAmountWithTax,
      totalAmountInLetters: stringfyPrice(totalAmountWithTax),

      customer: customer.value,

    }
    console.log("sale : ", sale)

  }


  return {
    lines,
    customer,
    mode,
    activity,
    save,
  };
}

