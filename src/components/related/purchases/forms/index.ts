import { Supplier } from "./Supplier";
import { Items } from "./Items";
import { OrderConfig } from "../../sales/forms/OrderConfig";
import { Summary } from "./Summary";

const Forms = {
  Items: Items,
  Supplier: Supplier,
  OrderConfig: OrderConfig,
  Summary: Summary,
}

export default Forms;

export type FormProps = {
  mode: "create" | "update";
  isSaving?: boolean;
};
