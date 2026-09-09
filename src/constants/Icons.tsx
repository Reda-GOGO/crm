import {
  FileText,
  ClipboardList,
  ArrowRightFromLine,
  FileEdit,
  Minus,
  Clock,
  CircleCheckBig,
  CircleX,
  CircleDot,
  type LucideIcon,
} from "lucide-react";

type ConfigType = {
  label: string;
  key: string;
  icon: LucideIcon;
  bg: string;
  text: string;
  border: string;
}

export const statuses: ConfigType[] = [
  {
    label: "Pending",
    icon: Clock,
    key: "Pending",
    bg: "bg-amber-50",
    text: "text-amber-900",
    border: "border-amber-200",
  },
  {
    label: "Paid",
    key: "Paid",
    icon: CircleCheckBig,
    bg: "bg-green-50",
    text: "text-green-800",
    border: "border-green-200",
  },
  {
    label: "Cancelled",
    key: "Cancelled",
    icon: CircleX,
    bg: "bg-red-50",
    text: "text-red-800",
    border: "border-red-200",
  },
  {
    label: "Partially Paid",
    key: "Partially Paid",
    icon: CircleDot,
    bg: "bg-violet-50",
    text: "text-violet-800",
    border: "border-violet-200",
  },
]
export const saleTypes: ConfigType[] = [
  {
    label: "Facture",
    key: "Invoice",
    icon: FileText,
    bg: "bg-blue-50",
    text: "text-blue-800",
    border: "border-blue-800",
  },
  {
    label: "Bon de commande",
    key: "Purchase Order",
    icon: ClipboardList,
    bg: "bg-green-50",
    text: "text-green-800",
    border: "border-green-200",
  },
  {
    label: "Bon de livraison",
    key: "Delivery Order",
    icon: ArrowRightFromLine,
    bg: "bg-amber-50",
    text: "text-amber-900",
    border: "border-amber-200",
  },
  {
    label: "Devis",
    key: "Quote",
    icon: FileEdit,
    bg: "bg-violet-50",
    text: "text-violet-800",
    border: "border-violet-200",
  },
  {
    label: "Not Specified",
    key: "Not Specified",
    icon: Minus,
    bg: "bg-muted",
    text: "text-muted-foreground",
    border: "border-border/40",
  }
]


export const paymentMethods = [
  {
    label: "Espèce",
    key: "Cash",
  },
  {
    label: "Chéque",
    key: "Check",
  },
  {
    label: "Virement Bancaire",
    key: "Bank Transfer",
  },
  {
    label: "Effet",
    key: "Debit",
  },
  {
    label: "Other",
    key: "Other",
  }
]
