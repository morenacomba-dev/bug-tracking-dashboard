import { PriorityBadge } from "@/components/priority-badge"
import { UserAvatar } from "@/components/user-avatar"
import type { Bug } from "@/lib/kanban-data"

export function BugCard({ bug }: { bug: Bug }) {
  return (
    <article className="group rounded-lg border border-border bg-card p-3 shadow-sm transition-colors hover:border-primary/40">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-muted-foreground">{bug.ticket}</span>
        <PriorityBadge priority={bug.priority} />
      </div>
      <h3 className="mt-2 text-sm leading-relaxed text-pretty text-card-foreground">
        {bug.title}
      </h3>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs text-muted-foreground">{bug.assignee.name}</span>
        <UserAvatar assignee={bug.assignee} />
      </div>
    </article>
  )
}
