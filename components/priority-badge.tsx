import { ArrowUp, Minus, ArrowDown } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Priority } from "@/lib/kanban-data"

const styles: Record<Priority, { className: string; Icon: typeof ArrowUp }> = {
  Alta: {
    className: "bg-priority-high text-priority-high-foreground",
    Icon: ArrowUp,
  },
  Media: {
    className: "bg-priority-medium text-priority-medium-foreground",
    Icon: Minus,
  },
  Baja: {
    className: "bg-priority-low text-priority-low-foreground",
    Icon: ArrowDown,
  },
}

export function PriorityBadge({ priority }: { priority: Priority }) {
  const { className, Icon } = styles[priority]
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-xs font-medium",
        className,
      )}
    >
      <Icon className="size-3" aria-hidden="true" />
      {priority}
    </span>
  )
}
