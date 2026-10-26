import type { Product } from "@/types";
import { ImageCard } from "./ImageCard";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Hash,
} from "lucide-react";
import { formatNumber } from "@/lib/utils";
import { useTranslation } from "react-i18next";
import { stockStatus } from "./stockStatus";
import Row from "@/components/shared/Row";
import Col from "@/components/shared/Col";
import { Price } from "@/components/shared/Price";


export function Identity({ product }: { product: Product }) {
  const namespace = "products.single."
  const { t } = useTranslation()
  const status = stockStatus(product.availableQty!, t, namespace);

  return (
    <Card className="overflow-hidden h-full ">
      <CardContent className="space-y-5">
        <div className="space-y-1.5">
          <Row className="gap-4 w-full">
            <div className="relative aspect-square w-35 h-35 overflow-hidden border-b bg-muted/30 rounded-lg">
              <ImageCard image={product.image} />
            </div>

            <Col className="w-full">
              <Row className="items-center gap-2">
                <h1 className="text-2xl font-medium leading-tight tracking-tight text-foreground">
                  {product.name}
                </h1>
                {product.archived && (
                  <Badge variant="outline" className="border-zinc-300 text-zinc-500">
                    {t(namespace + "product.archived")}
                  </Badge>
                )}
                {status.render()}
              </Row>
              <p className="flex items-center gap-1 font-mono text-sm text-muted-foreground">
                <Hash className="h-3.5 w-3.5" />
                {product.handle}
              </p>

              <Informations product={product} />
            </Col>
          </Row>
        </div>
      </CardContent>
    </Card>
  );
}

function Informations({ product }: { product: Product }) {
  const namespace = "products.single."
  const { t } = useTranslation()
  const base = product.units?.find((unit) => unit.isBase);
  const profit = product.price - product.cost;
  const profitPercent = profit / product.cost * 100;

  return (
    <Row>
      <Box label="stock">
        {formatNumber(product.availableQty!)} {base?.name ?? t(namespace + "product.units")}
      </Box>

      <Box label="price">
        <Price value={formatNumber(product.price)} />
      </Box>

      <Box label="profit">
        {formatNumber(profit)} <span className="text-emerald-500">{profit > 0 ? "+" : ""}{profitPercent.toFixed(2)}%</span>
      </Box>

      <Box label="sold, 30 days">
        <div className="flex gap-2">
          {
            formatNumber(product.availableQty!)
          }
          <span className="text-red-500">
            -19.45%
          </span>
        </div>
      </Box>

      <Box label="collection">
        {product.collection ? product.collection.name : "—"}
      </Box>

    </Row>
  )
}

function Box({ label, children }: {
  label: string,
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col rounded-lg p-2 w-full border">
      <div className="text-sm font-medium text-muted-foreground capitalize">{label}</div>
      <div className="text-xl  text-foreground">{children}</div>
    </div>
  )
}


