import { Price } from "@/components/shared/Price";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatNumber } from "@/lib/utils";
import type { Product } from "@/types";

export function Pricing({ product }: { product: Product }) {
  const profit = product.price - product.cost;
  const profitPercent = profit / product.cost * 100;
  const base = product.units?.find((unit) => unit.isBase);
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Pricing
        </CardTitle>
        <CardDescription>Information about the product's pricing relative to  <b>({base?.name})</b> </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Cost</span>
          <span className="capitalize text-[16px]">
            <Price value={formatNumber(product.cost)} />
          </span>
        </div>



        <div className="flex justify-between">
          <span className="text-muted-foreground">Price</span>
          <span className="capitalize text-[16px]">
            <Price value={formatNumber(product.price)} />
          </span>
        </div>


        <div className="flex justify-between">
          <span className="text-muted-foreground">Margin</span>
          <span className="capitalize text-[16px] flex">
            <Price value={formatNumber(profit.toFixed(2))} />
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-muted-foreground">Profit %</span>
          <span className="capitalize text-[16px] flex">
            <span className="text-emerald-500">{profit > 0 ? "+" : ""}{profitPercent.toFixed(2)}%</span>
          </span>
        </div>


      </CardContent>

    </Card>
  )
}
