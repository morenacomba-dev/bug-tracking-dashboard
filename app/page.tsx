import { Plus, Bug } from "lucide-react"
import { Button } from "@/components/ui/button"
import { KanbanColumn } from "@/components/kanban-column"
import { board } from "@/lib/kanban-data"

export default function Page() {
  return (
    <main className="min-h-svh px-4 py-6 md:px-8 md:py-8">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Bug className="size-5" aria-hidden="true" />
          </span>
          <div>
            <h1 className="text-lg font-semibold text-foreground">Seguimiento de Bugs</h1>
            <p className="text-sm text-muted-foreground">Tablero del equipo · Sprint 24</p>
          </div>
        </div>
        <Button size="lg">
          <Plus aria-hidden="true" />
          New Bug
        </Button>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        {board.map((column) => (
          <KanbanColumn key={column.id} column={column} />
        ))}
      </div>
    </main>
  )
}
