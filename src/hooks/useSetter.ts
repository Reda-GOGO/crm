import { useState } from "react"

export function useSetter<T>(init: T) {
  const [value, set] = useState<T>(init)
  return {
    value,
    set
  }
}
