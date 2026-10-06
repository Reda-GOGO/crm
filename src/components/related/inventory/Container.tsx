import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function Container({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <Card className={cn("relative overflow-hidden rounded-lg border-cyan-500/20 bg-background backdrop-blur-xl ", className)}>
      {/* Background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
      />

      <div className="pointer-events-none absolute inset-x-0 top-0 h-px animate-pulse bg-linear-to-r from-transparent via-foreground-400 to-transparent" />

      {/* Corner decorations */}
      <div className="absolute left-0 top-0 h-8 w-8 border-l-2 border-t-2 border-foreground-400/70 rounded-tl-lg" />
      <div className="absolute right-0 top-0 h-8 w-8 border-r-2 border-t-2 border-foreground-400/70 rounded-tr-lg" />
      <div className="absolute bottom-0 left-0 h-8 w-8 border-b-2 border-l-2 border-foreground-400/70 rounded-bl-lg" />
      <div className="absolute bottom-0 right-0 h-8 w-8 border-b-2 border-r-2 border-foreground-400/70 rounded-br-lg" />

      {children}
    </Card>
  )
}
