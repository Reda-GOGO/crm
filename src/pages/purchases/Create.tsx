import Forms from "@/components/related/purchases/forms";
import { Heading } from "@/components/related/purchases/Heading";
import Back from "@/components/shared/Back";
import { usePurchaseForm, type usePurchaseFormReturnType } from "@/hooks/forms/usePurchaseForm";

export default function Create() {
  const form = usePurchaseForm({ mode: "create" });
  return (
    <Back>
      <div className="mx-auto w-full max-w-345 py-0">
        <Heading mode="create" save={form.save} />
        <Content form={form} />
      </div>
    </Back>
  )
}

function Content({ form }: { form: usePurchaseFormReturnType }) {
  return (
    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12 lg:col-span-8 flex flex-col gap-3">
        <Forms.Items form={form} />
        <Forms.Summary form={form} />
      </div>
      <div className="col-span-12 flex flex-col gap-6 lg:col-span-4">
        <Forms.Supplier form={form} />
        <Forms.Payment />
      </div>
    </div>
  )
}
