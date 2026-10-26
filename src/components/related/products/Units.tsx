import { Price } from "@/components/shared/Price";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatNumber } from "@/lib/utils";
import type { Product, Unit } from "@/types";
import { Layers3 } from "lucide-react";


export function Units({ product }: { product: Product }) {
  const base = product.units?.find((unit) => unit.isBase);
  const variants = product.units?.filter((unit) => !unit.isBase) ?? [];
  console.log(variants)
  return (
    <Card className="sm:min-w-100 ">
      <CardHeader>
        <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Units
        </CardTitle>
        <CardDescription>Information about the product's units</CardDescription>
      </CardHeader>

      <CardContent>

        <div className="flex flex-col gap-2">
          <div className="flex flex-col rounded-lg border p-2">
            <span className="text-muted-foreground">Default</span>
            <span className="text-[16px]">{base?.name}</span>
          </div>
          {
            variants.length > 0 ? (
              <Variants variants={variants} base={base!} />
            ) : (<NoVariants />)
          }
        </div>


      </CardContent>

    </Card>
  )
}

function Variants({ variants, base }: { variants: Partial<Unit>[]; base: Unit }) {
  return (
    <div className="flex flex-col rounded-lg border p-2">
      <div className="flex items-center gap-1">
        <span className="text-muted-foreground ">Variants</span>
      </div>
      <div className={`grid grid-cols-[minmax(0,1fr)_7rem_6rem] items-baseline gap-x-3 px-3 shrink-0 pb-1 text-xs text-muted-foreground`}>
        <span className="flex">Name</span>
        <span className=" flex ">Price</span>
        <span className=" flex">Cost</span>
      </div>

      <ul className="min-h-0 flex-1 divide-y overflow-y-auto overscroll-contain border-t">

        {
          variants.map((unit) => <Variant key={unit.id} unit={unit} base={base} />)
        }
      </ul>
    </div>
  )
}


function Variant({ unit, base }: { unit: Partial<Unit>; base: Unit }) {
  const profit =
    unit.price != null && unit.cost
      ? ((unit.price - unit.cost) / unit.cost) * 100
      : null;

  return (
    <li className={`grid grid-cols-[minmax(0,1fr)_7rem_6rem] items-baseline gap-x-3 px-3 py-2`}>
      <div className="min-w-0">
        <p className="truncate text-base font-medium capitalize">{unit.name}</p>
        <p className="truncate text-xs tabular-nums text-muted-foreground">
          1 {unit.name} = {unit.quantityInBase} {base.name}
        </p>
      </div>

      {/* Price is a block element, so it gets its own cell and never sits inside text */}
      <div className="flex flex-col items-end whitespace-nowrap tabular-nums">
        <div className="text-base">
          <Price value={formatNumber(unit.price)} />
        </div>
        {profit !== null && (
          <span
            className={`text-xs ${profit >= 0
              ? "text-emerald-600 dark:text-emerald-400"
              : "text-red-600 dark:text-red-400"
              }`}
          >
            {profit >= 0 ? "+" : ""}
            {profit.toFixed(2)}%
          </span>
        )}
      </div>

      <div className="flex justify-end whitespace-nowrap text-sm tabular-nums text-muted-foreground">
        <Price value={formatNumber(unit.cost)} />
      </div>
    </li>
  );
}

function NoVariants() {
  return (
    <div className="flex flex-col  rounded-lg border p-2">
      <div className="flex items-center gap-1">
        <span className="text-muted-foreground ">Variants</span>
      </div>


      <div className="flex flex-col items-center justify-center py-8 text-center">
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-muted">
          <Layers3 className="h-5 w-5 text-muted-foreground" />
        </div>

        <p className="text-sm font-medium">No variants yet</p>
        <p className="mt-1 max-w-xs text-xs text-muted-foreground">
          Add variants to give this product different options.
        </p>

      </div>
    </div>
  )
}
