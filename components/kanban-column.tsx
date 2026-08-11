import { BugCard } from "@/components/bug-card"
import type { Column } from "@/lib/kanban-data"

const accents: Record<string, string> = {
  todo: "bg-muted-foreground/50",
  "in-progress": "bg-primary",
  done: "bg-priority-low-foreground",
}

export function KanbanColumn({ column }: { column: Column }) {
  return (
    <section className="flex min-w-0 flex-col rounded-xl bg-muted/40 p-3" aria-label={column.title}>
      <header className="mb-3 flex items-center gap-2 px-1">
        <span className={`size-2 rounded-full ${accents[column.id] ?? "bg-muted-foreground/50"}`} aria-hidden="true" />
        <h2 className="text-sm font-semibold text-foreground">{column.title}</h2>
        <span className="ml-auto rounded-md bg-background px-1.5 py-0.5 text-xs font-medium text-muted-foreground">
          {column.bugs.length}
        </span>
      </header>
      <div className="flex flex-col gap-3">
        {column.bugs.map((bug) => (
          <BugCard key={bug.id} bug={bug} />
        ))}
      </div>
    </section>
  )
}
