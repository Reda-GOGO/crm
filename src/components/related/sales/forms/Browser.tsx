import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ChevronsUpDown, ListFilter, Loader2, FileExclamationPoint } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger, DialogTitle, DialogDescription, DialogHeader, DialogFooter } from "@/components/ui/dialog";
import Row from "@/components/shared/Row";
import { useList, } from "@/hooks/useList";
import type { Product } from "@/types";
import { List } from "@/components/shared/listing/List";
import { forwardRef } from "react";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import type { useSaleFormReturnType } from "@/hooks/forms/useSaleForm";
import { Line } from "./Line";
import { useTranslation } from "react-i18next";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";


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
  form: useSaleFormReturnType
}) {
  return (
    <Dialog open={open.value} onOpenChange={open.toggle}>
      <DialogTrigger asChild>
        <Button size={"sm"} variant={"outline"}>
          Browse
        </Button>
      </DialogTrigger>
      <DialogContent
        onInteractOutside={(event) => {
          event.preventDefault();
        }}
        className="flex flex-col w-full sm:max-w-4xl h-[90vh] p-0 gap-0 overflow-hidden"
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


function Content({
  form,
}: {
  form: useSaleFormReturnType;
}) {

  const list = useList<Product>({
    resource: "products",
    mode: "infinite",
    limit: 10,
  });
  const items = list.data;
  const pagination = list.pagination;
  const meta = list.meta;

  const observerTarget = useInfiniteScroll({
    loading: list.loading || false,
    hasMore: meta.hasMore || false,
    onLoadMore: pagination.next
  })


  return (
    <div className="flex flex-col flex-1 min-h-0  pb-0 gap-4">
      <List list={list}>
        <List.Toolbar>
          <List.Search resource="products">
            {
              ({ search, setSearch }) => (

                <Row className="w-full items-center px-4">
                  <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search products ..."
                  />
                  <Badge className="flex p-2 h-8">
                    <span className="text-sm">All</span>
                    <ChevronsUpDown className="ml-auto size-4" />
                  </Badge>
                  <Button variant="outline" size="sm">
                    <ListFilter />
                  </Button>
                </Row>
              )
            }
          </List.Search>
        </List.Toolbar>
        <List.Grid className="flex-1  overflow-hidden">
          <div className="flex-1 min-h-0 overflow-hidden  gap-2 py-2">
            <ScrollArea className="h-full">
              <div className="flex h-full flex-col gap-2 px-4">
                {
                  list.error ? (<Error />) : (
                    list.loading && items.length === 0 ? (<Loading />) : (
                      items.length > 0 ? (
                        items.map((item) => (
                          <Line
                            key={item.id}
                            line={form.lines.actions.get(item.id)}
                            actions={form.lines.actions}
                            product={item}
                          />
                        ))
                      ) : (
                        <NoResults />
                      )
                    )
                  )
                }

                {items.length > 0 && (
                  <InfiniteLoader
                    ref={observerTarget}
                    loading={list.loading}
                    hasMore={meta.hasMore}
                  />
                )}
              </div>
              <ScrollBar />
            </ScrollArea>
          </div>
        </List.Grid>
      </List>

    </div>
  )
}
function Loading() {
  return (

    <div className="flex flex-col items-center justify-center py-16 text-center">
      <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      <p className="mt-3 text-sm text-muted-foreground">
        Searching products...
      </p>
    </div>
  )
}

function NoResults() {
  return (
    <div className="flex flex-col h-full items-center justify-center py-16 text-center">
      <div className="rounded-full bg-muted p-4">
        <ListFilter className="h-6 w-6 text-muted-foreground" />
      </div>

      <h3 className="mt-4 text-sm font-medium">
        No products found
      </h3>

      <p className="mt-1 text-sm text-muted-foreground">
        We couldn't find any products matching your search.
      </p>
    </div>

  )
}


function Error() {
  const { t } = useTranslation();
  return (
    <div className="w-full overflow-hidden rounded-xl border border-border shadow-sm h-full ">
      <Empty className="py-16 h-full">
        <EmptyHeader>
          <EmptyMedia className="h-20 w-20 rounded-full bg-background border-red-500 border-2  inset-3 ">
            <FileExclamationPoint className="h-10 w-10 text-red-500" />
          </EmptyMedia>

          <EmptyTitle>{t("list.error.title")}</EmptyTitle>

          <EmptyDescription className="max-w-sm text-center">
            {t("list.error.description")}
          </EmptyDescription>
        </EmptyHeader>

        <EmptyContent className="flex-row justify-center gap-2" >
          <Button>
            {t("list.error.retry")}
          </Button>
        </EmptyContent>
      </Empty>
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
