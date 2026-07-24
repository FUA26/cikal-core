import { cn } from "@/lib/utils"

export function LogoIcon({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex size-7 items-center justify-center rounded-lg border border-border/70 bg-background text-xs font-semibold text-foreground shadow-sm",
        className
      )}
    >
      CK
    </span>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <LogoIcon />
      <span className="text-sm font-semibold tracking-tight">Cikal Core</span>
    </span>
  )
}
