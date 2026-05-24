"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MoreHorizontal, Plus, Clock, AlignLeft, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTaskStore, Status, Priority } from "@/stores/useTaskStore";
import { useAuthStore } from "@/stores/useAuthStore";

const columns: { id: Status; title: string }[] = [
  { id: "todo", title: "To Do" },
  { id: "inProgress", title: "In Progress" },
  { id: "done", title: "Done" },
];

export function KanbanBoard() {
  const { user } = useAuthStore();
  const userId = user?.id || '';
  const { tasksByUser, addTask, updateTaskStatus, deleteTask } = useTaskStore();
  const tasks = tasksByUser[userId] || [];
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // New task form state
  const [title, setTitle] = useState("");
  const [course, setCourse] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [targetColumn, setTargetColumn] = useState<Status>("todo");

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !course || !userId) return;
    addTask(userId, { title, course, date: "Upcoming", priority, status: targetColumn });
    setTitle("");
    setCourse("");
    setIsModalOpen(false);
  };

  const getPriorityColor = (p: string) => {
    switch (p) {
      case "high": return "bg-rose-500/20 text-rose-400 border-rose-500/20";
      case "medium": return "bg-amber-500/20 text-amber-400 border-amber-500/20";
      case "low": return "bg-emerald-500/20 text-emerald-400 border-emerald-500/20";
      default: return "bg-white/10 text-white/70";
    }
  };

  if (!user) return null;

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <div className="flex gap-6 pb-4 overflow-x-auto overflow-y-hidden snap-x snap-mandatory flex-1 pt-2">
        {columns.map((column, colIdx) => {
          const columnTasks = tasks.filter((t) => t.status === column.id);

          return (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: colIdx * 0.1, duration: 0.4 }}
              key={column.id} 
              className="flex-shrink-0 w-[320px] flex flex-col snap-center glass-card rounded-2xl border border-white/5 bg-black/20"
            >
              <div className="p-4 flex items-center justify-between border-b border-white/5">
                <h3 className="font-semibold text-white flex items-center gap-2">
                  {column.title}
                  <span className="bg-white/10 text-xs px-2 py-0.5 rounded-full text-muted-foreground">
                    {columnTasks.length}
                  </span>
                </h3>
                <button 
                  onClick={() => { setTargetColumn(column.id); setIsModalOpen(true); }}
                  className="text-muted-foreground hover:text-white transition-colors p-1 rounded-md hover:bg-white/10"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <div className="p-3 flex-1 overflow-y-auto space-y-3">
                <AnimatePresence>
                  {columnTasks.map((task) => (
                    <motion.div 
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.2 }}
                      key={task.id} 
                      className="glass-card bg-black/40 hover:bg-white/5 border border-white/10 rounded-xl p-4 transition-colors group relative"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className={cn(
                          "text-[10px] font-bold uppercase px-2 py-1 rounded border",
                          getPriorityColor(task.priority)
                        )}>
                          {task.priority}
                        </span>
                        
                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            {column.id !== 'todo' && (
                              <button onClick={() => updateTaskStatus(userId, task.id, 'todo')} className="text-xs px-1.5 py-0.5 bg-white/10 rounded hover:bg-white/20 text-white">&lt;</button>
                            )}
                            {column.id === 'todo' && (
                              <button onClick={() => updateTaskStatus(userId, task.id, 'inProgress')} className="text-xs px-1.5 py-0.5 bg-primary/20 text-primary rounded hover:bg-primary/40">Start</button>
                            )}
                            {column.id === 'inProgress' && (
                              <button onClick={() => updateTaskStatus(userId, task.id, 'done')} className="text-xs px-1.5 py-0.5 bg-emerald-500/20 text-emerald-400 rounded hover:bg-emerald-500/40">Done</button>
                            )}
                            <button onClick={() => deleteTask(userId, task.id)} className="text-xs px-1.5 py-0.5 bg-rose-500/20 text-rose-400 rounded hover:bg-rose-500/40">Del</button>
                        </div>
                      </div>
                      
                      <h4 className="text-sm font-medium text-white mb-3">
                        {task.title}
                      </h4>
                      
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <div className="flex items-center gap-1.5 bg-white/5 px-2 py-1 rounded-md">
                          <AlignLeft className="w-3 h-3" />
                          <span className="truncate max-w-[100px]">{task.course}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span>{task.date.split(',')[0]}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
                
                {columnTasks.length === 0 && (
                  <div className="h-24 border-2 border-dashed border-white/10 rounded-xl flex items-center justify-center text-sm text-muted-foreground">
                    No tasks
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Add Task Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-card w-full max-w-md p-6 rounded-2xl border border-white/10 shadow-2xl relative"
            >
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute right-4 top-4 text-muted-foreground hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
              <h2 className="text-xl font-semibold text-white mb-6">Add New Task</h2>
              <form onSubmit={handleAddTask} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-sm text-white/80">Title</label>
                  <input required value={title} onChange={e => setTitle(e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-primary/50 focus:outline-none" placeholder="Task name..." />
                </div>
                <div className="space-y-1">
                  <label className="text-sm text-white/80">Course</label>
                  <input required value={course} onChange={e => setCourse(e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-primary/50 focus:outline-none" placeholder="e.g. Physics 101" />
                </div>
                <div className="space-y-1">
                  <label className="text-sm text-white/80">Priority</label>
                  <select value={priority} onChange={e => setPriority(e.target.value as Priority)} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-primary/50 focus:outline-none appearance-none">
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
                <button type="submit" className="w-full py-2.5 mt-2 bg-primary hover:bg-primary/90 text-white rounded-xl font-medium transition-colors">
                  Save Task
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
