import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { saleTypes } from "@/constants/Icons";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldLegend, FieldSeparator, FieldSet } from "@/components/ui/field"
import Row from "@/components/shared/Row";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { RefreshCw, Settings } from "lucide-react";
import { useBoolean } from "@/hooks/useBoolean";




export function OrderConfig() {

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm"> Order Configuration</CardTitle>
        <CardDescription>Adjust configurations about your sale order</CardDescription>
      </CardHeader>
      <CardContent className="flex gap-2 flex-col">
        <FieldSet >
          <FieldGroup>
            <DocumentField />

          </FieldGroup>
        </FieldSet>
      </CardContent>
    </Card>
  );
}




export default function DocumentField() {
  const show = useBoolean()

  return (
    <Field className="space-y-5">
      <div>
        <Label htmlFor="type" className="text-sm font-medium">
          Order Document
        </Label>

        <Select defaultValue="Invoice">
          <SelectTrigger className="mt-2 w-full">
            <SelectValue placeholder="Select order document type" />
          </SelectTrigger>

          <SelectContent>
            {saleTypes.map((type) => (
              <SelectItem key={type.label} value={type.key}>
                <type.icon className="mr-2 h-4 w-4" />
                <span>{type.label}</span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <FieldDescription className="mt-2">
          Initial document type is{" "}
          <span className="font-semibold">Invoice</span>.
        </FieldDescription>
      </div>

      <FieldSeparator />

      <ShippingInfo />

      <Button
        variant={show.value ? "outline" : "default"}
        onClick={() => show.toggle()}
      >
        <Settings />
        {show.value ? "Hide Advanced Configuration" : "Advanced Configuration"}
      </Button>
      {/* Document Reference */}
      {
        show.value && (
          <ReferenceField />
        )
      }

    </Field>
  );
}






function ShippingInfo() {
  return (
    <FieldGroup className="w-full">
      <FieldSet className="w-full">
        <FieldLegend className="w-full">
          <Row className="justify-between items-center gap-2">
            <Label className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
              Shipping Information
            </Label>
          </Row>
        </FieldLegend>
        <FieldDescription>
          Enter your shipping information
        </FieldDescription>
        <Field>
          <FieldLabel className="w-full">
            {/* <Label className="text-sm font-medium uppercase tracking-wider text-muted-foreground"> */}
            Shipping Address
            {/* </Label> */}
          </FieldLabel>
          <Input placeholder="Enter your shipping address" />
          <FieldDescription>
            Enter your shipping address
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel className="w-full">
            {/* <Label className="text-sm font-medium uppercase tracking-wider text-muted-foreground"> */}
            Shipping Method
            {/* </Label> */}
          </FieldLabel>
          <Input placeholder="Enter your shipping method" />
          <FieldDescription>
            Enter your shipping method
          </FieldDescription>
        </Field>
      </FieldSet>
    </FieldGroup>
  )

}


function generateDocumentReference() {
  return `INV-${new Date().getFullYear()}-${Math.floor(
    100000 + Math.random() * 900000
  )}`;
}

function ReferenceField() {
  const [isManualReference, setIsManualReference] = useState(false);

  const [documentReference, setDocumentReference] = useState(() =>
    generateDocumentReference()
  );

  const regenerateReference = () => {
    setDocumentReference(generateDocumentReference());
  };
  return (

    <div className="rounded-lg border bg-muted/20 p-4 space-y-4">
      <div className="flex items-start justify-between">
        <div>
          <Label
            htmlFor="documentReference"
            className="text-sm font-medium"
          >
            Document Reference
          </Label>

          <p className="hidden text-sm text-muted-foreground mt-1">
            A unique identifier for this document. It is generated
            automatically, but you can edit it if needed.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Label
            htmlFor="manual-reference"
            className="text-xs text-muted-foreground"
          >
            Manual
          </Label>

          <Switch
            id="manual-reference"
            checked={isManualReference}
            onCheckedChange={setIsManualReference}
          />
        </div>
      </div>

      <div className="flex gap-2">
        <Input
          id="documentReference"
          value={documentReference}
          onChange={(e) => setDocumentReference(e.target.value)}
          readOnly={!isManualReference}
          className="font-mono"
        />

        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={regenerateReference}
          disabled={isManualReference}
        >
          <RefreshCw className="h-4 w-4" />
        </Button>
      </div>

      {!isManualReference && (
        <p className="text-xs text-muted-foreground">
          Reference is generated automatically. Enable{" "}
          <span className="font-medium">Manual</span> to edit it.
        </p>
      )}
    </div>
  )
}
