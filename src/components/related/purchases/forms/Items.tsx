import Row from "@/components/shared/Row";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Input } from "@/components/ui/input";
import { Package, PackageMinus, Search } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger, DialogTitle, DialogDescription, DialogHeader } from "@/components/ui/dialog";
import { useBoolean } from "@/hooks/useBoolean";
import { Browser } from "./Browser";
import { useList, type useListReturnType } from "@/hooks/useList";
import type { Product } from "@/types";
import { Item } from "./Item";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { TableRow, TableBody, TableHead, TableHeader } from "@/components/ui/table";



export function Items() {
  const open = useBoolean();
  const list = useList<Product>({
    resource: "products",
    mode: "infinite",
    limit: 20,
  });
  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle className="flex gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <Package className="h-3.5 w-3.5 text-primary" />
          Products
        </CardTitle>
        <CardDescription>
          Products associated with this purchase order.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 ">
        <Row className="w-full justify-between">
          <div
            className="flex relative w-full"
          >
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="search for product"
              onFocus={() => open.on()}
              className="pl-8"
            ></Input>
          </div>
          <Row>
            <Browser open={open} list={list} />
            <PreviousSales />
          </Row>
        </Row>
        <SaleItems list={list} />
      </CardContent>
    </Card>
  )
}



function PreviousSales() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size={"sm"} variant={"default"}>
          Previous Sales
        </Button>
      </DialogTrigger>
      <DialogContent
        className="flex flex-col w-full sm:max-w-4xl h-[90vh] p-0 gap-0 overflow-hidden"
      >
        <DialogHeader className="px-6 pt-6 pb-4 shrink-0">
          <DialogTitle>Previous Sales</DialogTitle>
          <DialogDescription>Select from previous sales products to add to the order.</DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  )
}



function SaleItems({ list }: { list: useListReturnType<Product> }) {
  const selection = list.draftSelection;
  const selectedItems = selection.selectedArray;


  const columns = [
    { label: "", className: "w-14" },
    { label: "Name", className: "w-40" },
    { label: "Price", className: "w-40 " },
    { label: "Unit", className: "w-28" },
    { label: "Quantity", className: "w-48 text-center" },
    { label: "Total", className: "w-44 text-right" },
    { label: "", className: "w-14" },
  ];

  if (selectedItems.length === 0) return (
    <div className="w-full">
      <div className="flex w-full">
        <span className="text-sm uppercase text-muted-foreground">
          0 Selected Items
        </span>
      </div>
      <NoItems />
    </div>

  )

  if (selectedItems.length > 0) {
    return (
      <div className="w-full">
        <div className="flex w-full">
          <span className="text-sm uppercase text-muted-foreground">
            {selectedItems.length} Selected Items
          </span>
        </div>
        <div className="@container flex flex-col gap-1 py-1 h-110">
          <ScrollArea className="[&>[data-radix-scroll-area-viewport]>div]:!block h-full px-0">
            <table className=" w-full caption-bottom text-sm ">
              <TableHeader className="sticky top-0 z-10  bg-muted ">
                <TableRow>
                  {columns.map((column, index) => (
                    <TableHead key={index} className={column.className}>
                      {column.label}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody className="">
                {selectedItems.map(item => (
                  <Item key={item.id}
                    isAdded={selection.isSelected(item.id)}
                    toggle={() => selection.toggle(item)}
                    product={item} />
                ))}
              </TableBody>
            </table>
            <ScrollBar orientation="vertical" />
            <ScrollBar orientation="horizontal" />

          </ScrollArea>
        </div>
      </div>

    )
  }
}



function NoItems() {
  return (
    <div className="h-130 flex w-full items-center justify-center">
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <PackageMinus />
          </EmptyMedia>
          <EmptyTitle>No Product Added Yet</EmptyTitle>
          <EmptyDescription>
            You haven&apos;t added any product yet, Start adding products to
            your collection .
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <div className="flex gap-2">
            <Button variant="outline" type="button">
              Add Product
            </Button>
          </div>
        </EmptyContent>
      </Empty>
    </div>
  )
}
