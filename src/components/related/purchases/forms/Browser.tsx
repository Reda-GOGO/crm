import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ChevronsUpDown, ListFilter, Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger, DialogTitle, DialogDescription, DialogHeader, DialogFooter } from "@/components/ui/dialog";
import Row from "@/components/shared/Row";
import type { useListReturnType } from "@/hooks/useList";
import type { Product } from "@/types";
import { List } from "@/components/shared/listing/List";
import { forwardRef } from "react";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Item } from "./Item";
import { TableRow, TableBody, TableCell, TableHead, TableHeader } from "@/components/ui/table";
import { cn } from "@/lib/utils";


type useBooleanType = {
  value: boolean;
  on: () => void;
  off: () => void;
  toggle: () => void;
};

export function Browser({
  open,
  list,
}: {
  open: useBooleanType
  list: useListReturnType<Product>
}) {
  return (
    <Dialog open={open.value} onOpenChange={open.toggle}>
      <DialogTrigger asChild>
        <Button size={"sm"} variant={"outline"}>
          Browse
        </Button>
      </DialogTrigger>
      <DialogContent
        className="flex flex-col w-full sm:max-w-5xl h-[90vh] p-0 gap-0 overflow-hidden"
      >
        <DialogHeader className="px-6 pt-6 pb-4 shrink-0">
          <DialogTitle>Products</DialogTitle>
          <DialogDescription>Select products to add to the order.</DialogDescription>
        </DialogHeader>

        <Content list={list} />

        <DialogFooter className="mb-0 mx-0">

          <Button onClick={() => open.off()} variant="outline">Cancel</Button>
          <Button onClick={() => open.off()} variant="default">Save</Button>
        </DialogFooter>

      </DialogContent>
    </Dialog>
  )
}
const columns = [
  { label: "", className: "w-14" },
  { label: "Name", className: "w-40" },
  { label: "Price", className: "w-40 " },
  { label: "Unit", className: "w-28" },
  { label: "Quantity", className: "w-48 text-center" },
  { label: "Total", className: "w-44 text-right" },
  { label: "", className: "w-14" },
];

function Content({ list }: { list: useListReturnType<Product> }) {
  const items = list.data;
  const pagination = list.pagination;
  const meta = list.meta;
  const selection = list.draftSelection;

  const observerTarget = useInfiniteScroll({
    loading: list.loading || false,
    hasMore: meta.hasMore || false,
    onLoadMore: pagination.next,
  });

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4 pb-0">
      <List list={list}>
        <List.Toolbar>
          <List.Search resource="products">
            {({ search, setSearch }) => (
              <Row className="w-full items-center gap-2 px-4">
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products ..."
                  className="min-w-0 flex-1"
                />
                <Badge className="flex h-8 shrink-0 p-2">
                  <span className="text-sm">collection</span>
                  <ChevronsUpDown className="ml-auto size-4" />
                </Badge>
                <Button variant="outline" size="sm" className="shrink-0">
                  <ListFilter />
                </Button>
              </Row>
            )}
          </List.Search>
        </List.Toolbar>

        <List.Grid className="min-h-0 flex-1 gap-0 overflow-hidden">
          {/* @container: the layout reacts to this box's width, not the screen's */}
          <div className="@container mx-4 h-full min-h-0">
            <ScrollArea
              className={cn(
                "h-full rounded-xl border",
                // Radix wraps the content in a display:table div, which breaks
                // sticky headers and width: 100%. Make it a normal block.
                "[&>[data-radix-scroll-area-viewport]>div]:!block",
              )}
            >
              <table className="block w-full caption-bottom text-sm ">
                <TableHeader className="sticky top-0 z-10  bg-muted ">
                  <TableRow>
                    {columns.map((column, index) => (
                      <TableHead key={index} className={column.className}>
                        {column.label}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>

                <TableBody className="block @4xl:table-row-group">
                  {items.map((item) => (
                    <Item
                      key={item.id}
                      isAdded={selection.isSelected(item.id)}
                      toggle={() => selection.toggle(item)}
                      product={item}
                    />
                  ))}

                  {items.length === 0 && !list.loading && (
                    <TableRow>
                      <TableCell
                        colSpan={columns.length + 1}
                        className="h-24 text-center text-muted-foreground"
                      >
                        No products found
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </table>

              {/* Outside the table so the markup stays valid; still inside the scroll area */}
              <InfiniteLoader
                ref={observerTarget}
                loading={list.loading}
                hasMore={meta.hasMore}
              />

              <ScrollBar orientation="vertical" />
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
          </div>
        </List.Grid>
      </List>
    </div>
  );
}




const InfiniteLoader = forwardRef<
  HTMLDivElement,
  {
    loading: boolean;
    hasMore: boolean;
  }
>(
  ({ loading, hasMore }, ref) => {
    return (
      <div ref={ref} className="py-4 flex justify-center w-full">
        {loading ? (
          <div className="flex items-center gap-2 text-muted-foreground animate-pulse">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span className="text-xs">Loading more products...</span>
          </div>
        ) : hasMore ? (
          <div className="h-4" />
        ) : (
          <span className="text-xs text-muted-foreground opacity-50">
            No more products to show
          </span>
        )}
      </div>
    )
  }
);


