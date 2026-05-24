import { KanbanBoard } from "@/components/dashboard/KanbanBoard";

export default function TasksPage() {
  return (
    <div className="h-full flex flex-col gap-6">
      <div className="mb-2 shrink-0">
        <h2 className="text-2xl font-bold text-white tracking-tight">Task Management</h2>
        <p className="text-muted-foreground mt-1">Organize your assignments and study goals via Kanban.</p>
      </div>

      <KanbanBoard />
    </div>
  );
}
