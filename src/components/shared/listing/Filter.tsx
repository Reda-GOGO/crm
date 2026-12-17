import { Button } from "@/components/ui/button";
import type { useFilters } from "@/hooks/useFilters";
import { ArrowUpDown } from "lucide-react";
import { useListContext } from "./ListContext";

type FilterRenderProps = ReturnType<typeof useFilters>

type FilterProps = {
  children?: (props: FilterRenderProps) => React.ReactNode;

}

export function Filter<T>({ children }: FilterProps) {

  const { filters } = useListContext<T>()

  if (children) return children(filters)

  return (
    <Button variant="outline" size="sm">
      <ArrowUpDown />
    </Button>
  )
}
