
import type { Column } from "@/components/shared/listing/List";
import { ProductImage } from "@/components/shared/ProductImage";
import { Checkbox } from "@/components/ui/checkbox";
import type { useListReturnType } from "@/hooks/useList";
import { useTranslation } from "react-i18next";
// import { stockStatus } from "../products";
import { formatDistanceToNow } from "date-fns";
import { cn } from "@/lib/utils";

type Product = {
  id: number;
  name: string;
  handle: string;
  description: string | null;
  image: string | null;
  createdAt: Date;
  updatedAt: Date | null;
  archived: boolean;
  cost: number;
  price: number;
  availableQty: number | null;
  collectionId: number | null;
  collection: {
    handle: string;
    name: string;
  };
};

export function createColumns({
  list,
}: {
  list: useListReturnType<Product>;
}) {
  const { t, i18n } = useTranslation();
  const dir = i18n.resolvedLanguage === "ar" ? "rtl" : "ltr";
  const alignClass = dir === "rtl" ? "text-right" : "text-left";

  return [
    {
      key: "select",
      header: (
        <Checkbox
          onCheckedChange={() =>
            list.selection.toggleAll(list.data.map((e) => e.id))
          }
          className={dir === "rtl" ? "mr-3" : "ml-1"}
          dir={dir}
        />
      ),
      className: "w-10 px-3",
      cell: (product: Product) => (
        <Checkbox
          checked={list.selection.isSelected(Number(product.id))}
          onCheckedChange={() => list.selection.toggle(Number(product.id))}
          className={dir === "rtl" ? "mr-3" : "ml-1"}
        />
      ),
    },
    {
      key: "name",
      header: t("Product"),
      className: alignClass,
      cell: (product: Product) => (
        <div className="flex min-w-80 items-center gap-3 py-1">
          <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-border bg-muted">
            <ProductImage src={product.image!} />
          </div>
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-sm font-medium text-foreground">
              {product.name}
            </span>
            {/* <span className="truncate text-xs text-muted-foreground"> */}
            {/*   {product.handle} */}
            {/* </span> */}
          </div>
        </div>
      ),
    },
    {
      key: "collection",
      header: t("Collection"),
      className: alignClass,
      cell: (product: Product) => (
        <div className="flex min-w-40 items-center gap-2.5">

          {product.collection ? (
            <span className="truncate text-sm text-foreground p-1.5">
              {product.collection.name}
            </span>
          ) : (
            <span className="text-sm italic text-muted-foreground">
              {t("No collection")}
            </span>
          )}
        </div>
      ),
    },
    {
      key: "status",
      header: t("Stock"),
      className: alignClass,
      cell: (product: Product) => (
        <div className="flex flex-col">
          <div className="flex items-center">
            {stockStatus(product.availableQty!, t, "products.single.").render()}
          </div>
        </div>
      ),
    },
    {
      key: "updatedAt",
      header: t("Last Update"),
      className: alignClass,
      cell: (product: Product) => {
        const date = new Date(product.updatedAt ?? product.createdAt);

        return (
          <div className={cn("flex flex-col gap-0.5", alignClass)}>
            <span className="text-sm text-foreground">
              {formatDistanceToNow(date, { addSuffix: true })}
            </span>
            <span className="text-xs text-muted-foreground">
              {date.toLocaleTimeString(i18n.language, {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>
        );
      },
    },
  ] satisfies Column<Product>[];
}



import { Badge } from "@/components/ui/badge";
import type { TFunction } from "i18next";

const LOW_STOCK_THRESHOLD = 10;
export function stockStatus(qty: number, t: TFunction, namespace: string) {
  if (qty <= 0) {
    return {
      label: t(namespace + "stock.outOfStock"),
      className:
        "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900 dark:bg-rose-950 dark:text-rose-400",
      render: () => (
        <Badge
          variant="outline"
        >
          {t(namespace + "stock.outOfStock")}
        </Badge>
      ),
    };
  }

  if (qty < LOW_STOCK_THRESHOLD) {
    return {
      label: t(namespace + "stock.lowStock"),
      className:
        "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-400",
      render: () => (
        <Badge
          variant="secondary"
        >
          {t(namespace + "stock.lowStock")}
        </Badge>
      ),
    };
  }

  return {
    label: t(namespace + "stock.inStock"),
    className:
      "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-400",
    render: () => (
      <Badge
        variant="default"
      >
        {t(namespace + "stock.inStock")}
      </Badge>
    ),
  };
}











// import type { Column } from "@/components/shared/listing/List";
// import { ProductImage } from "@/components/shared/ProductImage";
// import { Checkbox } from "@/components/ui/checkbox";
// import type { useListReturnType } from "@/hooks/useList";
// import { useTranslation } from "react-i18next";
// import { stockStatus } from "../products";
// import { formatDistanceToNow } from "date-fns";
// import { FolderOpen } from "lucide-react";
//
// type Product = {
//   id: number;
//   name: string;
//   handle: string;
//   description: string | null;
//   image: string | null;
//   createdAt: Date;
//   updatedAt: Date | null;
//   archived: boolean;
//   cost: number;
//   price: number;
//   availableQty: number | null;
//   collectionId: number | null;
//   Collection: {
//     handle: string;
//     name: string;
//   };
// }
//
// export function createColumns({
//   list,
// }: {
//   list: useListReturnType<Product>;
// }) {
//   const { t, i18n } = useTranslation();
//   const dir = i18n.resolvedLanguage === "ar" ? "rtl" : "ltr";
//   return [
//     {
//       key: "select",
//       header: <Checkbox
//         onCheckedChange={
//           () => list.selection.toggleAll(list.data.map((e) => e.id))
//         }
//         className={dir === "rtl" ? "mr-3" : ""}
//         dir={dir} />,
//       className: "w-10 px-3",
//       cell: (product: Product) => <Checkbox
//         checked={list.selection.isSelected(Number(product.id))}
//         onCheckedChange={
//           () => list.selection.toggle(Number(product.id))
//         } className={dir === "rtl" ? "mr-3" : ""} />,
//     },
//     {
//       key: "name",
//       header: t("Product"),
//       className: dir === "rtl" ? "text-right" : "text-left",
//       cell: (product: Product) => (
//         <div
//           className="flex items-center gap-2 min-w-80">
//           <ProductImage src={product.image!} />
//           <span>{product.name}</span>
//         </div>
//       ),
//     },
//     {
//       key: "collection",
//       header: t("Collection"),
//       className: dir === "rtl" ? "text-right" : "text-left",
//       cell: (product: Product) => (
//         <div className="flex min-w-[160px] items-center gap-2">
//           <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-muted">
//             <FolderOpen className="h-4 w-4 text-muted-foreground" />
//           </div>
//
//           {product.Collection ? (
//             <span className="truncate text-sm text-foreground">
//               {product.Collection.name}
//             </span>
//           ) : (
//             <span className="text-sm italic text-muted-foreground">
//               {t("No collection")}
//             </span>
//           )}
//         </div>
//       ),
//     },
//     {
//       key: "status",
//       header: t("Stock Status"),
//       className: dir === "rtl" ? "text-right" : "text-left",
//       cell: (product: Product) => (
//         <div >
//           {stockStatus(product.availableQty!, t, "products.single.").render()}
//         </div >
//       ),
//
//     },
//     {
//       key: "updatedAt",
//       header: t("Last Update"),
//       className: dir === "rtl" ? "text-right" : "text-left",
//       cell: (product: Product) => {
//         const date = new Date(product.updatedAt ?? product.createdAt);
//
//         return (
//           <div className="flex flex-col gap-0.5">
//             <span className="text-sm font-medium text-foreground">
//               {formatDistanceToNow(date, {
//                 addSuffix: true,
//               })}
//             </span>
//
//             <span className="text-xs text-muted-foreground">
//               {date.toLocaleTimeString(i18n.language, {
//                 hour: "2-digit",
//                 minute: "2-digit",
//               })}
//             </span>
//           </div>
//         );
//       },
//     }
//
//
//   ] satisfies Column<Product>[];
// }
//
//
//
