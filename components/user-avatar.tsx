import { cn } from "@/lib/utils"
import type { Assignee } from "@/lib/kanban-data"

export function UserAvatar({ assignee }: { assignee: Assignee }) {
  return (
    <span
      className={cn(
        "flex size-7 shrink-0 items-center justify-center rounded-full text-[0.7rem] font-semibold ring-2 ring-card",
        assignee.color,
      )}
      title={`Asignado a ${assignee.name}`}
      aria-label={`Asignado a ${assignee.name}`}
    >
      {assignee.initials}
    </span>
  )
}
