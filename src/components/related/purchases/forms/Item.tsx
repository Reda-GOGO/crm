import Col from "@/components/shared/Col";
import { Price } from "@/components/shared/Price";
import { ProductImage } from "@/components/shared/ProductImage";
import Row from "@/components/shared/Row";
import { Button } from "@/components/ui/button";
import { cn, formatNumber } from "@/lib/utils";
import type { Product } from "@/types";
import { Minus, Plus, Trash } from "lucide-react";
import { stockStatus } from "../../products";
import { useTranslation } from "react-i18next";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export function Item({
  product,
  isAdded,
  toggle,
}: {
  product: Product;
  isAdded: boolean;
  toggle: () => void;
}) {
  const { t } = useTranslation()
  const status = stockStatus(product.availableQty!, t, "products.single.");

  return (
    <div
      className={cn(
        "group w-full grid grid-cols-12 items-center rounded-xl border p-2",
        "bg-background transition-all duration-200",
        "hover:border-primary/30 hover:bg-muted/30 hover:shadow-sm",
        isAdded && "border-2 border-emerald-400/40 bg-emerald-50/30 dark:bg-emerald-950/10"
      )}
    >
      <div className="col-span-1">
        {/* Image */}
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border bg-muted shadow-sm">
          <ProductImage
            src={product.image!}
            className={cn(
              "h-full w-full object-cover transition-transform duration-300",
              "group-hover:scale-105"
            )}
          />

        </div>
      </div>
      <div className="col-span-3">
        {/* Content */}
        <Col className=" gap-1 px-2">
          <span className="text-sm font-semibold tracking-tight">
            {product.name}
          </span>

          <span>
            {status.render()}
          </span>

        </Col>
      </div>

      {isAdded && <Details product={product} />}

      <div className="col-span-2 col-start-13">
        {/* Action */}
        <Button
          variant={isAdded ? "destructive" : "default"}
          size="icon"
          onClick={toggle}
          className={cn(
            "shrink-0 rounded-full transition-all",
            !isAdded && "opacity-90 group-hover:opacity-100"
          )}
        >
          {isAdded ? (
            <Trash className="h-4 w-4" />
          ) : (
            <Plus className="h-4 w-4" />
          )}
        </Button>
      </div>
    </div>
  );
}



function Details({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1)
  return (
    <>
      <div className="col-span-2">
        <Row className="min-w-0 gap-3 items-center">

          <Price value={formatNumber(product.price)} />
        </Row>
      </div>

      <div className="col-span-1">
        <span>
          {product.unit}
        </span>
      </div>


      <div className="col-span-3">
        <Quantity quantity={quantity} setQuantity={setQuantity} />
      </div>


      <div className="col-span-2">
        <Col className="min-w-0 gap-0 items-end px-2">

          {formatNumber(product.price * quantity)}
          <span>MAD</span>
        </Col>

      </div>
    </>

  )
}

function Quantity({ quantity, setQuantity }: { quantity: number, setQuantity: (quantity: number) => void }) {
  return (
    <Row className="gap-1">
      <Button
        variant="outline"
        onClick={() => setQuantity(quantity - 1)}
        size="icon" className="h-7 w-7">
        <Minus className="h-4 w-4" />
      </Button>

      <Input
        type="number"
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
        onWheel={(e) => e.currentTarget.blur()}
        className="h-7 text-center text-[13px]"
      />

      <Button
        variant="outline"
        onClick={() => setQuantity(quantity + 1)}
        size="icon" className="h-7 w-7">
        <Plus className="h-4 w-4" />
      </Button>
    </Row>

  )
}
