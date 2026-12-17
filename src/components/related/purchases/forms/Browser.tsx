import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ChevronsUpDown, ListFilter, Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger, DialogTitle, DialogDescription, DialogHeader, DialogFooter } from "@/components/ui/dialog";
import Row from "@/components/shared/Row";
import { useList } from "@/hooks/useList";
import type { Collection, Product } from "@/types";
import { List } from "@/components/shared/listing/List";
import { forwardRef } from "react";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Item } from "./Item";
import { TableRow, TableBody, TableCell, TableHead, TableHeader } from "@/components/ui/table";
import { cn } from "@/lib/utils";
import type { usePurchaseFormReturnType } from "@/hooks/forms/usePurchaseForm";
import type { useFilters } from "@/hooks/useFilters";
import { useSetter } from "@/hooks/useSetter";


type useBooleanType = {
  value: boolean;
  on: () => void;
  off: () => void;
  toggle: () => void;
};

export function Browser({
  open,
  form,
}: {
  open: useBooleanType
  form: usePurchaseFormReturnType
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

        <Content form={form} />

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

function Content({
  form
}: {
  form: usePurchaseFormReturnType
}) {
  const list = useList<Product>({
    resource: "products",
    mode: "infinite",
    limit: 20,
  });
  const items = list.data;
  const pagination = list.pagination;
  const meta = list.meta;

  const observerTarget = useInfiniteScroll({
    loading: list.loading || false,
    hasMore: meta.hasMore || false,
    onLoadMore: pagination.next,
  });

  const activeCollection = useSetter("All")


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
                  <span className="text-sm">{activeCollection.value}</span>
                  <ChevronsUpDown className="ml-auto size-4" />
                </Badge>
                <Button variant="outline" size="sm" className="shrink-0">
                  <ListFilter />
                </Button>
              </Row>
            )}
          </List.Search>
          <List.Filter>
            {
              (filters) => (
                <Filtering filters={filters} setActive={activeCollection.set} />
              )
            }
          </List.Filter>
        </List.Toolbar>

        <List.Grid className="min-h-0 flex-1 gap-0 overflow-hidden">
          {/* @container: the layout reacts to this box's width, not the screen's */}
          <div className="@container mx-4 h-full min-h-0">
            <ScrollArea
              className={cn(
                "h-full rounded-xl border",
                // Radix wraps the content in a display:table div, which breaks
                // sticky headers and width: 100%. Make it a normal block.
                "[&>[data-radix-scroll-area-viewport]>div]:block!",
              )}
            >
              <table className="block w-full caption-bottom text-sm ">
                <TableHeader className=" sticky top-0 z-10  bg-muted ">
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
                      line={form.lines.actions.get(item.id)}
                      actions={form.lines.actions}
                      product={item}
                    />
                  ))}

                  {items.length === 0 && !list.loading && (
                    <TableRow>
                      <TableCell
                        colSpan={columns.length - 1}
                        className="h-24 text-center text-muted-foreground w-full"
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

type CollectionDTO = Collection & { _count: { products: number } }

function Filtering({
  filters,
  setActive
}: {
  filters: ReturnType<typeof useFilters>;
  setActive: (value: string) => void;
}) {

  const list = useList<CollectionDTO>({
    resource: "collections",
    mode: "page",
    limit: 50,
  })

  const collections = list.data;

  const filterBy = (collection: CollectionDTO) => {
    filters.set({ key: "collectionId", value: collection.id });
    setActive(collection.name)
  }

  const reset = () => {
    filters.reset()
    setActive("All")
  }


  return (
    <div className="flex flex-wrap px-4 py-2 gap-1">

      <Button
        autoFocus
        onClick={reset}
        className={cn("bg-primary/80 dark:bg-muted dark:text-primary text-xs h-7 px-4 py-1 rounded-full hover:bg-primary-dark  transition-all duration-200",
          Object.keys(filters.value).length == 0 ? "outline-none ring-2 ring-green-400" : ""
        )}
      >
        <span>All</span>
      </Button>

      {collections.map((collection) => (
        <Button
          key={collection.handle}
          onClick={() => filterBy(collection)}
          className={cn("bg-gray-100 text-xs h-7 text-gray-800 px-4 py-1 rounded-full hover:bg-gray-200  transition-all duration-200",
            filters.value.value === collection.id ? "outline-none ring-2 ring-green-400" : ""
          )}
        >
          <span>{collection.name}</span>
          <span className="ml-2 rounded-full bg-background text-primary text-xs p-1 w-5 h-5 flex items-center justify-center font-semibold">
            {collection._count?.products}
          </span>
        </Button>
      ))}
    </div>
  )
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


