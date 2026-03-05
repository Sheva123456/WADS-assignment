export type Assignment = {
  id: number
  title: string
  dueDate: string
  status: string
  description: string
}

export let assignments: Assignment[] = [
  { id: 1, title: "Math Homework", dueDate: "2026-03-10", status: "Finished",description: "Numbers 5-10" }
]