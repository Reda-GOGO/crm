import { forwardRef } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Building2,
  Check,
  FileExclamationPoint,
  Hash,
  Info,
  ListFilter,
  Loader2,
  Mail,
  Phone,
  Plus,
  Search,
  User,
  UserCheck, UserMinus, UserPlus, X
} from "lucide-react"
import { Field } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import Col from "@/components/shared/Col"
import Row from "@/components/shared/Row"
import { useList } from "@/hooks/useList"
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { List } from "@/components/shared/listing/List"
import { useTranslation } from "react-i18next"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import type { usePurchaseFormReturnType } from "@/hooks/forms/usePurchaseForm"
import type { SupplierType, usePurchaseSupplierFormReturnType } from "@/hooks/forms/usePurchaseSupplierForm"



export function Supplier({ form }: { form: usePurchaseFormReturnType }) {
  const supplier = form.supplier;


  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <span className="flex items-center gap-2">
            <Info className="h-3.5 w-3.5 text-primary" />
            Customer
          </span>
          {!supplier.isEmpty() && (
            <Button
              variant="ghost"
              size="sm"
              className="h-6 px-2 text-[10px] text-muted-foreground hover:text-destructive"
              onClick={() => supplier.clear()}
            >
              <X className="mr-1 h-3 w-3" /> Change
            </Button>
          )}
        </CardTitle>
        <CardDescription>
          {!supplier.isEmpty() ? "Active supplier assigned to this sale" : "Select supplier or create new supplier for the purchase"}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!supplier.isEmpty() ? (
          <Actual supplier={supplier.value} onClear={() => supplier.clear()} />
        ) : (
          <Content form={supplier} />
        )}
      </CardContent>
    </Card>
  )
}


function Anonymous({ onClear }: { onClear: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center text-center rounded-lg border border-border bg-muted/20 p-6 space-y-4 w-full">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
        <UserMinus className="h-6 w-6" />
      </div>
      <div className="space-y-1">
        <p className="text-sm font-semibold">Walk-in / Anonymous Supplier</p>
        <p className="text-xs text-muted-foreground">No supplier profile attached to this transaction</p>
      </div>
      <Button
        onClick={onClear}
        variant="outline" size="sm" className="w-full text-xs mt-2">
        Change Supplier
      </Button>
    </div>

  )
}

function Actual({ supplier, onClear }: { supplier: SupplierType; onClear: () => void }) {
  if (supplier.mode === "anonymous") {
    return (
      <Anonymous onClear={onClear} />
    )
  }

  return (
    <div className="flex flex-col justify-between rounded-lg border border-primary/20 bg-primary/5 p-4 space-y-4 w-full">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
            <UserCheck className="h-5 w-5" />
          </div>
          <div className="space-y-0.5">
            <p className="text-sm font-bold text-foreground">{supplier.name}</p>
            {supplier.company && (
              <span className="inline-block rounded bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                {supplier.company}
              </span>
            )}
          </div>
        </div>
        <Button variant="outline" size="sm" onClick={onClear} className="h-7 text-xs border-primary/20 hover:bg-primary/10">
          Change
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-primary/10 text-xs">
        <div className="space-y-0.5">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Email</span>
          <p className="font-medium text-foreground truncate">{supplier.email}</p>
        </div>
        {supplier.phone && (
          <div className="space-y-0.5">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Phone</span>
            <p className="font-medium text-foreground truncate">{supplier.phone}</p>
          </div>
        )}
        {supplier.ice && (
          <div className="space-y-0.5 col-span-2">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">ICE</span>
            <p className="font-medium text-foreground truncate">{supplier.ice}</p>
          </div>
        )}
      </div>
    </div>
  )
}
function Content({ form }: { form: usePurchaseSupplierFormReturnType }) {
  return (
    <Tabs defaultValue="create" className="w-full">
      <TabsList className="flex w-full justify-between">
        <TabsTrigger value="create" className="flex-1"><UserPlus className="mr-1.5 h-3.5 w-3.5" /> New Supplier</TabsTrigger>
        <TabsTrigger value="search" className="flex-1"><Search className="mr-1.5 h-3.5 w-3.5" /> Find Supplier</TabsTrigger>
      </TabsList>
      <TabsContent value="create" className="pt-2"><Create form={form} /></TabsContent>
      <TabsContent value="search" className="pt-2"><Find onSelect={form.set} /></TabsContent>
      {/* <TabsContent value="search" className="pt-2"><Find /></TabsContent> */}
    </Tabs>
  )
}

function Create({ form }: { form: usePurchaseSupplierFormReturnType }) {
  const supplier = form.value;

  return (
    <div>
      <Col>
        <Field>
          <Label className="text-xs font-semibold text-muted-foreground uppercase">Full Name</Label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <Input
              required
              value={supplier.name}
              onChange={(e) => form.set({ name: e.target.value })}
              className="pl-9 h-9 text-sm bg-muted/20"
              placeholder="e.g John Doe"
            />
          </div>
        </Field>
        <Field>
          <Label className="text-xs font-semibold text-muted-foreground uppercase">Email</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <Input
              required
              type="email"
              value={supplier.email}
              onChange={(e) => form.set({ email: e.target.value })}
              className="pl-9 h-9 text-sm bg-muted/20"
              placeholder="e.g john@example.com"
            />
          </div>
        </Field>

        <div className="flex items-center gap-2 py-1">
          <div className="flex-1 h-px bg-border" />
          <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/40">Optional</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        <Field>
          <Label className="text-xs font-semibold text-muted-foreground uppercase">Company</Label>
          <div className="relative">
            <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <Input
              value={supplier.company}
              onChange={(e) => form.set({ company: e.target.value })}
              className="pl-9 h-9 text-sm bg-muted/20"
              placeholder="Acme Inc"
            />
          </div>
        </Field>

        <Row>
          <Field>
            <Label className="text-xs font-semibold text-muted-foreground uppercase">Phone</Label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <Input
                value={supplier.phone}
                onChange={(e) => form.set({ phone: e.target.value })}
                className="pl-9 h-9 text-sm bg-muted/20"
                placeholder="+(212)6 555-12347"
              />
            </div>
          </Field>
          <Field>
            <Label className="text-xs font-semibold text-muted-foreground uppercase">Ice</Label>
            <div className="relative">
              <Hash className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <Input
                value={supplier.ice}
                onChange={(e) => form.set({ ice: e.target.value })}
                className="pl-9 h-9 text-sm bg-muted/20"
                placeholder="00000000"
              />
            </div>
          </Field>
        </Row>
      </Col>

      <div className="flex flex-col w-full gap-2 pt-4 pb-2">
        <Button
          onClick={() => form.set({ mode: "new" })}
          variant="default" className="w-full">
          <Plus className="mr-1.5 h-4 w-4" /> Add & Select Supplier
        </Button>
        <Button
          type="button"
          variant="ghost"
          className="w-full text-xs text-muted-foreground hover:text-foreground"
          onClick={() => form.set({ name: "Anonymous", email: "N/A", mode: "anonymous" })}
        >
          Continue as Walk-in / Anonymous
        </Button>
      </div>
    </div>
  )
}

function Find({ onSelect }: { onSelect: usePurchaseSupplierFormReturnType["set"] }) {
  const list = useList<SupplierType>({
    resource: "suppliers",
    mode: "infinite",
    limit: 4,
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
    <div className="space-y-3">
      <List list={list}>
        <List.Toolbar>
          <List.Search resource="products">
            {
              ({ search, setSearch }) => (

                <Row className="w-full items-center px-4">
                  <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search suppliers ..."
                  />
                  <Button variant="outline" size="sm">
                    <ListFilter />
                  </Button>
                </Row>
              )
            }
          </List.Search>
        </List.Toolbar>
        <List.Grid className="flex-1  overflow-hidden">
          <div className="h-60 overflow-hidden py-2">
            <ScrollArea className="h-full">
              <div className="flex  flex-col gap-2 px-4">
                {
                  list.error ? (<Error />) : (
                    list.loading && items.length === 0 ? (<Loading />) : (
                      items.length > 0 ? (
                        items.map((item) => (
                          <Item
                            key={item.id}
                            onSelect={onSelect}
                            supplier={item}
                          />
                        ))
                      ) : (
                        <NoSuppliers />
                      )
                    )
                  )
                }
                <InfiniteLoader
                  ref={observerTarget}
                  loading={list.loading}
                  hasMore={meta.hasMore}
                />
              </div>
              <ScrollBar />
            </ScrollArea>
          </div>
        </List.Grid>
      </List>

      <div className="pt-2">
        <Button
          type="button"
          variant="outline"
          className="w-full text-xs"
          onClick={() => onSelect({ name: "Anonymous", email: "N/A", mode: "anonymous" })}
        >
          Skip &amp; Continue as Walk-in / Anonymous
        </Button>
      </div>
    </div>
  )
}



function Item({
  onSelect,
  supplier
}: {
  onSelect: (supplier: SupplierType) => void,
  supplier: SupplierType
}) {
  return (
    <div
      key={supplier.id}
      onClick={() => onSelect({ ...supplier, mode: "existing" })}
      className="group flex items-center justify-between rounded-lg border border-border/60 bg-card p-2.5 transition-all hover:border-primary/50 hover:bg-muted/30 cursor-pointer"
    >
      <div className="space-y-0.5">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-foreground">{supplier.name}</span>
          {supplier.company && (
            <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
              {supplier.company}
            </span>
          )}
        </div>
        <p className="text-[11px] text-muted-foreground">{supplier.email} {supplier.phone ? `• ${supplier.phone}` : ""}</p>
      </div>
      <Button size="sm" variant="ghost" className="h-7 w-7 p-0 group-hover:bg-primary group-hover:text-primary-foreground">
        <Check className="h-3.5 w-3.5" />
      </Button>
    </div>

  )
}


function NoSuppliers() {
  return (
    <div className="py-8 text-center text-xs text-muted-foreground">
      No suppliers found matching your search.
    </div>
  )
}


function Loading() {
  return (

    <div className="flex flex-col items-center justify-center py-16 text-center">
      <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      <p className="mt-3 text-sm text-muted-foreground">
        Searching suppliers...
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
            <span className="text-xs">Loading more suppliers...</span>
          </div>
        ) : hasMore ? (
          <div className="h-4" />
        ) : (
          <span className="text-xs text-muted-foreground opacity-50">
            No more suppliers to show
          </span>
        )}
      </div>
    )
  }
);


