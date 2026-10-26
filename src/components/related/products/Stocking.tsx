import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatNumber } from "@/lib/utils";
import type { Product } from "@/types";

export function Stocking({ product }: { product: Product }) {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Stock and Suppliers
        </CardTitle>
        <CardDescription>Information about the product's stock and suppliers</CardDescription>
      </CardHeader>

      <CardContent>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Available</span>
          <span className=" text-[16px]">
            {formatNumber(product.availableQty!)} units
          </span>
        </div>



        <div className="flex justify-between">
          <span className="text-muted-foreground">Low Stock Alert</span>
          <span className=" text-[16px]">
            10 units
          </span>
        </div>


        <div className="flex justify-between">
          <span className="text-muted-foreground">Supplier</span>
          <span className="font-semibold text-[16px]">
            Acme Corp
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-muted-foreground">Last Update</span>
          <span className=" text-[16px]">
            20 days ago
          </span>
        </div>


      </CardContent>

    </Card>
  )
}

