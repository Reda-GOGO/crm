import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatNumber, stringfyPrice } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Price } from "@/components/shared/Price";
import type { usePurchaseFormReturnType } from "@/hooks/forms/usePurchaseForm";
import { Receipt } from "lucide-react";


export function Summary({ form }: { form: usePurchaseFormReturnType }) {

  const totalAmount = form.lines.totalCost;
  const totalTax = totalAmount * 0.2;
  const totalWithTax = totalAmount + totalTax;
  const items = form.lines.lines


  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <Receipt className="h-3.5 w-3.5 text-primary" />
          Payment Summary
        </CardTitle>

        {/* <CardTitle className="text-sm"> Payment Summary</CardTitle> */}
      </CardHeader>
      <CardContent className="flex gap-2 flex-col">
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>Subtotal ({items.length} items)</span>
          <Price value={formatNumber(totalAmount)} />
        </div>

        <div className="flex justify-between text-sm text-muted-foreground">
          <span>Tax (20%)</span>
          <Price value={formatNumber(totalTax)} />
        </div>


        <div className="border-t pt-4 flex justify-between items-center font-medium text-base">
          <span>Total</span>
          <Price value={formatNumber(totalWithTax)} />
        </div>

        <div className="flex flex-col space-y-1 pt-4">
          <Label className="text-sm font-medium">
            Total Amount in French Words
          </Label>
          <div className="p-2 border rounded-md bg-muted text-sm text-muted-foreground leading-relaxed">
            {stringfyPrice(totalWithTax)}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
