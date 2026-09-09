import { Activity } from "./Activity";
import { Customer } from "./Customer";
import { Items } from "./Items";
import { OrderConfig } from "./OrderConfig";
import { Payment } from "./Payment";
import { Summary } from "./Summary";

const Forms = {
  Items: Items,
  Customer: Customer,
  Payment: Payment,
  OrderConfig: OrderConfig,
  Summary: Summary,
  Activity: Activity,
}

export default Forms;

export type FormProps = {
  mode: "create" | "update";
  isSaving?: boolean;
};
