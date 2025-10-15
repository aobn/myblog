import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// 标签颜色映射与哈希 - 作者: xxh
const TAG_COLORS = [
  "bg-rose-500","bg-pink-500","bg-fuchsia-500","bg-purple-500","bg-indigo-500",
  "bg-blue-500","bg-sky-500","bg-cyan-500","bg-teal-500","bg-emerald-500",
  "bg-green-500","bg-lime-600","bg-yellow-500","bg-amber-500","bg-orange-500",
  "bg-red-500"
]

function hashString(input: string): number {
  let hash = 0
  for (let i = 0; i < input.length; i++) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0
  }
  return hash
}

function getTagColorByName(name: string): string {
  if (!name) return ""
  const idx = hashString(name) % TAG_COLORS.length
  return TAG_COLORS[idx]
}

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden jelly-light",
  {
    variants: {
      variant: {
        default:
          "border-transparent text-primary-foreground",
        secondary:
          "border-transparent text-secondary-foreground",
        destructive:
          "border-transparent text-destructive focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40",
        outline:
          "text-foreground",
        tag:
          "border-transparent text-white", /* 标签着色变体 - 作者: xxh */
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant,
  colorKey,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean; colorKey?: string }) {
  const Comp = asChild ? Slot : "span"

  return (
    <Comp
      data-slot="badge"
      className={cn(
        badgeVariants({ variant }),
        variant === "tag" && colorKey ? getTagColorByName(colorKey) : "",
        className
      )}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
