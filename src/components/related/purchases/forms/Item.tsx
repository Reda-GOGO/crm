import { Price } from "@/components/shared/Price";
import { ProductImage } from "@/components/shared/ProductImage";
import { cn, formatNumber } from "@/lib/utils";
import { Minus, Plus, Trash } from "lucide-react";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { stockStatus } from "../../products";
import { TableCell, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { Product } from "@/types";

export type Line = { price: number; unit: string; quantity: number };

// Accepts "1,5" and "1.5" and "1 250,00".
const parse = (s: string) => {
  const n = Number(s.replace(/\s/g, "").replace(",", "."));
  return Number.isFinite(n) ? n : NaN;
};

export function Item({
  product,
  isAdded,
  toggle,
  onLineChange,
}: {
  product: Product;
  isAdded: boolean;
  toggle: () => void;
  // Called on every committed edit. Use it to store the line in your sale / purchase
  // form, because the values below live in this row only until you lift them.
  onLineChange?: (line: Line) => void;
}) {
  const { t } = useTranslation();
  const status = stockStatus(product.availableQty!, t, "products.single.");

  const [line, setLine] = useState<Line>({
    price: product.price,
    unit: product.unit,
    quantity: 1,
  });

  const update = (patch: Partial<Line>) => {
    const next = { ...line, ...patch };
    setLine(next);
    onLineChange?.(next);
  };

  return (
    <TableRow data-state={isAdded ? "selected" : undefined} className="group">
      {/* Image */}
      <TableCell className="py-1.5 pr-0 pl-3">
        <div className="h-9 w-9 overflow-hidden rounded-md border bg-muted">
          <ProductImage src={product.image!} className="h-full w-full object-contain" />
        </div>
      </TableCell>

      {/* Name + stock status */}
      <TableCell className="py-1.5">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{product.name}</p>
          <div className="mt-0.5">{status.render()}</div>
        </div>
      </TableCell>

      {isAdded ? (
        <>
          <TableCell className="py-1.5  tabular-nums whitespace-nowrap">
            <EditableValue
              value={line.price}
              display={<Price value={formatNumber(line.price)} />}
              onCommit={(draft) => {
                const n = parse(draft);
                if (n >= 0) update({ price: n });
              }}
            />
          </TableCell>

          <TableCell className="py-1.5">
            <EditableValue
              value={line.unit}
              display={line.unit}
              inputMode="text"
              onCommit={(draft) => {
                const u = draft.trim();
                if (u) update({ unit: u });
              }}
            />
          </TableCell>

          <TableCell className="py-1.5">
            <Quantity
              quantity={line.quantity}
              setQuantity={(quantity) => update({ quantity })}
            />
          </TableCell>

          <TableCell className="py-1.5 text-right tabular-nums whitespace-nowrap">
            {/* Editing the total recomputes the unit price: total / quantity */}
            <EditableValue
              value={line.price * line.quantity}
              display={<Price value={formatNumber(line.price * line.quantity)} />}
              onCommit={(draft) => {
                const n = parse(draft);
                if (n >= 0 && line.quantity > 0) update({ price: n / line.quantity });
              }}
            />
          </TableCell>
        </>
      ) : (
        <>
          {/* Not added yet: show the catalog price and unit as context for choosing */}
          <TableCell className="py-1.5  tabular-nums whitespace-nowrap text-muted-foreground">
            <Price value={formatNumber(product.price)} />
          </TableCell>
          <TableCell className="py-1.5 text-muted-foreground">{product.unit}</TableCell>
          <TableCell colSpan={2} />
        </>
      )}

      {/* Action */}
      <TableCell className="py-1.5 pr-3 text-right">
        <Button
          variant={isAdded ? "ghost" : "default"}
          size="icon"
          onClick={toggle}
          aria-label={isAdded ? "Remove product" : "Add product"}
          className={cn(
            "h-8 w-8 shrink-0 rounded-full",
            isAdded && "text-muted-foreground hover:text-destructive",
          )}
        >
          {isAdded ? <Trash className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        </Button>
      </TableCell>
    </TableRow>
  );
}

function Quantity({
  quantity,
  setQuantity,
}: {
  quantity: number;
  setQuantity: (quantity: number) => void;
}) {
  return (
    <div className="flex items-center justify-center gap-1">
      <Button
        variant="outline"
        size="icon"
        className="h-7 w-7"
        aria-label="Decrease quantity"
        onClick={() => setQuantity(Math.max(1, quantity - 1))}
      >
        <Minus className="h-4 w-4" />
      </Button>

      <Input
        type="number"
        min={1}
        value={quantity}
        onFocus={(e) => e.currentTarget.select()}
        onChange={(e) => {
          const n = Math.floor(Number(e.target.value));
          if (n >= 1) setQuantity(n);
        }}
        onWheel={(e) => e.currentTarget.blur()}
        className="h-7 w-24 px-1 text-center text-[13px]"
      />

      <Button
        variant="outline"
        size="icon"
        className="h-7 w-7"
        aria-label="Increase quantity"
        onClick={() => setQuantity(quantity + 1)}
      >
        <Plus className="h-4 w-4" />
      </Button>
    </div>
  );
}

// Click a value to edit it. Enter or clicking away saves, Esc cancels.
// No floating ✓ / ✗ buttons, so nothing overlaps the next row.
export function EditableValue({
  value,
  display,
  onCommit,
  inputMode = "decimal",
}: {
  value: string | number;
  display: React.ReactNode;
  onCommit: (draft: string) => void;
  inputMode?: "decimal" | "text";
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const done = useRef(false);

  const start = () => {
    done.current = false;
    setDraft(String(value));
    setEditing(true);
  };

  const finish = (save: boolean) => {
    if (done.current) return; // Enter followed by blur must not commit twice
    done.current = true;
    if (save) onCommit(draft);
    setEditing(false);
  };

  if (!editing) {
    return (
      <button
        type="button"
        onClick={start}
        className="-mx-1 rounded-sm px-1 underline decoration-muted-foreground/40 decoration-dotted underline-offset-4 hover:bg-muted"
      >
        {display}
      </button>
    );
  }

  return (
    <Input
      autoFocus
      value={draft}
      inputMode={inputMode}
      spellCheck={false}
      onFocus={(e) => e.currentTarget.select()}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={() => finish(true)}
      onKeyDown={(e) => {
        if (e.key === "Enter") finish(true);
        if (e.key === "Escape") finish(false);
      }}
      className={cn(
        "h-7 w-full min-w-0 px-2 text-[13px]",
        inputMode === "decimal" && "text-right",
      )}
    />
  );
}



