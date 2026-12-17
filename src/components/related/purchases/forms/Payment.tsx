import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import Row from "@/components/shared/Row";
import { Button } from "@/components/ui/button";
import { paymentMethods, statuses } from "@/constants/Icons";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { CreditCard, Settings } from "lucide-react";

function MethodField() {
  const [active, setActive] = useState("Espèce");
  return (
    <Field>
      <Label htmlFor="type" className="text-xs  uppercase tracking-wider text-muted-foreground py-2">
        Payment Method
      </Label>

      <Row className="gap-1 flex-wrap">
        {
          paymentMethods.map((type) => (
            <Button
              key={type.key}
              onClick={() => setActive(type.label)}
              variant="secondary"
              className={cn(
                " text-xs h-7  px-4 py-1 rounded-full transition-all duration-200",
                type.label === active ? " border-2 border-primary " : ""
              )}
            >
              {type.label}
            </Button>
          ))
        }
      </Row>


      <FieldDescription>
        initial value is <span className="font-semibold">Espèce</span>
      </FieldDescription>
    </Field>
  )
}

function StatusField() {
  return (
    <Field>
      <Label htmlFor="type" className="text-xs  uppercase tracking-wider text-muted-foreground py-2">
        Payment Status
      </Label>

      <RadioGroup defaultValue="Pending" className="w-fit">
        {
          statuses.map((status) =>
          (
            <Field key={status.label} orientation="horizontal" >
              <RadioGroupItem key={status.label} value={status.key} />
              <FieldLabel htmlFor={status.key} className="font-normal">
                <status.icon className="h-4 w-4" />
                {status.label}
              </FieldLabel>
            </Field>
          ))
        }
      </RadioGroup>


      <FieldDescription>
        initial value is <span className="font-semibold">Pending</span>
      </FieldDescription>
    </Field>
  )
}
export function Payment() {


  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <CreditCard className="h-3.5 w-3.5 text-primary" />
          Payment Setting
        </CardTitle>
        {/* <CardTitle className="text-sm"> Payment Settings</CardTitle> */}
      </CardHeader>
      <CardContent className="flex gap-2 flex-col">

        <MethodField />
        <StatusField />
        <Button>
          <Settings />
          Advanced settings
        </Button>
      </CardContent>
    </Card>
  );
}
