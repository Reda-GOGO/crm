import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, Check, Hash, Info, Mail, Phone, Plus, Search, User, UserCheck, UserMinus, UserPlus, X } from "lucide-react"
import { Field } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import Col from "@/components/shared/Col"
import Row from "@/components/shared/Row"
import type { useSaleFormReturnType } from "@/hooks/forms/useSaleForm"

// Mock database for existing customers
const MOCK_CUSTOMERS = [
  { id: "1", name: "John Doe", email: "john@example.com", company: "Acme Inc", phone: "+212 6 555-12347", ice: "12345678" },
  { id: "2", name: "Sarah Smith", email: "sarah@techcorp.io", company: "TechCorp", phone: "+212 6 111-22334", ice: "87654321" },
  { id: "3", name: "Mohammed Alami", email: "m.alami@startup.ma", company: "Maghreb Solutions", phone: "+212 6 998-87766", ice: "11223344" },
  { id: "4", name: "Taleb Alami", email: "m.taleb@startup.ma", company: "Maghreb Tech", phone: "+212 6 998-87766", ice: "11223344" },
]

export type CustomerType = {
  id?: string
  name: string
  email: string
  company?: string
  phone?: string
  ice?: string
  isNew?: boolean
  isAnonymous?: boolean
}

export function Customer({ form }: { form: useSaleFormReturnType }) {
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerType | null>(null)

  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <span className="flex items-center gap-2">
            <Info className="h-3.5 w-3.5 text-primary" />
            Customer
          </span>
          {selectedCustomer && (
            <Button
              variant="ghost"
              size="sm"
              className="h-6 px-2 text-[10px] text-muted-foreground hover:text-destructive"
              onClick={() => setSelectedCustomer(null)}
            >
              <X className="mr-1 h-3 w-3" /> Change
            </Button>
          )}
        </CardTitle>
        <CardDescription>
          {selectedCustomer ? "Active customer assigned to this sale" : "Select customer or create new customer for the sale"}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {selectedCustomer ? (
          <Actual customer={selectedCustomer} onClear={() => setSelectedCustomer(null)} />
        ) : (
          <Content onSelect={setSelectedCustomer} />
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
        <p className="text-sm font-semibold">Walk-in / Anonymous Customer</p>
        <p className="text-xs text-muted-foreground">No customer profile attached to this transaction</p>
      </div>
      <Button
        onClick={onClear}
        variant="outline" size="sm" className="w-full text-xs mt-2">
        Change Customer
      </Button>
    </div>

  )
}

function Actual({ customer, onClear }: { customer: CustomerType; onClear: () => void }) {
  if (customer.isAnonymous) {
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
            <p className="text-sm font-bold text-foreground">{customer.name}</p>
            {customer.company && (
              <span className="inline-block rounded bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                {customer.company}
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
          <p className="font-medium text-foreground truncate">{customer.email}</p>
        </div>
        {customer.phone && (
          <div className="space-y-0.5">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Phone</span>
            <p className="font-medium text-foreground truncate">{customer.phone}</p>
          </div>
        )}
        {customer.ice && (
          <div className="space-y-0.5 col-span-2">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">ICE</span>
            <p className="font-medium text-foreground truncate">{customer.ice}</p>
          </div>
        )}
      </div>
    </div>
  )
}
function Content({ onSelect }: { onSelect: (customer: CustomerType) => void }) {
  return (
    <Tabs defaultValue="create" className="w-full">
      <TabsList className="flex w-full justify-between">
        <TabsTrigger value="create" className="flex-1"><UserPlus className="mr-1.5 h-3.5 w-3.5" /> New Customer</TabsTrigger>
        <TabsTrigger value="search" className="flex-1"><Search className="mr-1.5 h-3.5 w-3.5" /> Find Customer</TabsTrigger>
      </TabsList>
      <TabsContent value="create" className="pt-2"><Create onSelect={onSelect} /></TabsContent>
      <TabsContent value="search" className="pt-2"><Find onSelect={onSelect} /></TabsContent>
    </Tabs>
  )
}

function Create({ onSelect }: { onSelect: (customer: CustomerType) => void }) {
  const [formData, setFormData] = useState({ name: "", email: "", company: "", phone: "", ice: "", isNew: true })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.email) return
    onSelect({ id: Date.now().toString(), ...formData })
  }

  return (
    <form onSubmit={handleSubmit}>
      <Col>
        <Field>
          <Label className="text-xs font-semibold text-muted-foreground uppercase">Full Name</Label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <Input
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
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
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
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
                value={formData.ice}
                onChange={(e) => setFormData({ ...formData, ice: e.target.value })}
                className="pl-9 h-9 text-sm bg-muted/20"
                placeholder="00000000"
              />
            </div>
          </Field>
        </Row>
      </Col>

      <div className="flex flex-col w-full gap-2 pt-4 pb-2">
        <Button type="submit" variant="default" className="w-full">
          <Plus className="mr-1.5 h-4 w-4" /> Add & Select Customer
        </Button>
        <Button
          type="button"
          variant="ghost"
          className="w-full text-xs text-muted-foreground hover:text-foreground"
          onClick={() => onSelect({ name: "Anonymous", email: "N/A", isAnonymous: true })}
        >
          Continue as Walk-in / Anonymous
        </Button>
      </div>
    </form>
  )
}

function Find({ onSelect }: { onSelect: (customer: CustomerType) => void }) {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredCustomers = MOCK_CUSTOMERS.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.company?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.phone?.includes(searchQuery)
  )

  return (
    <div className="space-y-3">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
        <Input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-9 h-9 text-sm bg-muted/20"
          placeholder="Search by name, email, company, or phone..."
        />
      </div>

      <div className="max-h-[260px] overflow-y-auto space-y-1.5 pr-1">
        {filteredCustomers.length === 0 ? (
          <NoCustomers />
        ) : (
          filteredCustomers.map((customer) => (
            <Item onSelect={onSelect} customer={customer} />
          ))
        )}
      </div>

      <div className="pt-2">
        <Button
          type="button"
          variant="outline"
          className="w-full text-xs"
          onClick={() => onSelect({ name: "Anonymous", email: "N/A", isAnonymous: true })}
        >
          Skip &amp; Continue as Walk-in / Anonymous
        </Button>
      </div>
    </div>
  )
}

function Item({
  onSelect,
  customer
}: {
  onSelect: (customer: CustomerType) => void,
  customer: CustomerType
}) {
  return (
    <div
      key={customer.id}
      onClick={() => onSelect(customer)}
      className="group flex items-center justify-between rounded-lg border border-border/60 bg-card p-2.5 transition-all hover:border-primary/50 hover:bg-muted/30 cursor-pointer"
    >
      <div className="space-y-0.5">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-foreground">{customer.name}</span>
          {customer.company && (
            <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
              {customer.company}
            </span>
          )}
        </div>
        <p className="text-[11px] text-muted-foreground">{customer.email} {customer.phone ? `• ${customer.phone}` : ""}</p>
      </div>
      <Button size="sm" variant="ghost" className="h-7 w-7 p-0 group-hover:bg-primary group-hover:text-primary-foreground">
        <Check className="h-3.5 w-3.5" />
      </Button>
    </div>

  )
}


function NoCustomers() {
  return (
    <div className="py-8 text-center text-xs text-muted-foreground">
      No customers found matching your search.
    </div>
  )
}
