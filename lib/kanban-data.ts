export type Priority = "Alta" | "Media" | "Baja"

export type ColumnId = "todo" | "in-progress" | "done"

export interface Assignee {
  name: string
  initials: string
  /** Tailwind classes for the avatar background/text */
  color: string
}

export interface Bug {
  id: string
  ticket: string
  title: string
  priority: Priority
  assignee: Assignee
}

export interface Column {
  id: ColumnId
  title: string
  bugs: Bug[]
}

const people: Record<string, Assignee> = {
  maria: { name: "María Ruiz", initials: "MR", color: "bg-chart-1 text-primary-foreground" },
  diego: { name: "Diego Salas", initials: "DS", color: "bg-primary text-primary-foreground" },
  ana: { name: "Ana Ortega", initials: "AO", color: "bg-chart-3 text-primary-foreground" },
  luis: { name: "Luis Peña", initials: "LP", color: "bg-chart-4 text-primary-foreground" },
  sofia: { name: "Sofía Vega", initials: "SV", color: "bg-chart-5 text-primary-foreground" },
}

export const board: Column[] = [
  {
    id: "todo",
    title: "To Do",
    bugs: [
      {
        id: "1",
        ticket: "BUG-142",
        title: "El botón de pago no responde en Safari móvil",
        priority: "Alta",
        assignee: people.maria,
      },
      {
        id: "2",
        ticket: "BUG-138",
        title: "Los tooltips se recortan dentro del modal de ajustes",
        priority: "Baja",
        assignee: people.luis,
      },
    ],
  },
  {
    id: "in-progress",
    title: "In Progress",
    bugs: [
      {
        id: "3",
        ticket: "BUG-131",
        title: "La paginación duplica resultados al cambiar de filtro",
        priority: "Media",
        assignee: people.diego,
      },
      {
        id: "4",
        ticket: "BUG-129",
        title: "Fuga de memoria en la vista de dashboard en tiempo real",
        priority: "Alta",
        assignee: people.ana,
      },
    ],
  },
  {
    id: "done",
    title: "Done",
    bugs: [
      {
        id: "5",
        ticket: "BUG-118",
        title: "Error 500 al exportar informes con caracteres UTF-8",
        priority: "Media",
        assignee: people.sofia,
      },
      {
        id: "6",
        ticket: "BUG-112",
        title: "El modo oscuro no persiste tras recargar la página",
        priority: "Baja",
        assignee: people.maria,
      },
    ],
  },
]
