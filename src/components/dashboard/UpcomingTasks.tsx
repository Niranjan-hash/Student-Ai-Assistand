"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Circle, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTaskStore } from "@/stores/useTaskStore";
import { useAuthStore } from "@/stores/useAuthStore";
import Link from "next/link";

export function UpcomingTasks() {
  const { user } = useAuthStore();
  const userId = user?.id || '';
  const { tasksByUser, updateTaskStatus } = useTaskStore();
  const tasks = tasksByUser[userId] || [];
  
  // Only show tasks that are not done, ordered by some basic logic
  const upcomingTasks = tasks.filter(t => t.status !== "done").slice(0, 4);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.5 }}
      className="glass-card rounded-2xl p-6 flex flex-col h-[400px]"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-white">Upcoming Tasks</h3>
          <p className="text-sm text-muted-foreground">You have {upcomingTasks.length} pending tasks</p>
        </div>
        <Link href="/tasks" className="text-sm font-medium text-primary hover:text-primary/80 transition-colors">
          View All
        </Link>
      </div>
      
      <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-hide">
        {upcomingTasks.map((task) => (
          <div 
            key={task.id}
            className="p-4 rounded-xl border transition-all duration-200 group flex items-start gap-3 bg-black/20 border-white/10 hover:border-primary/50 hover:bg-white/5"
          >
            <button 
              onClick={() => updateTaskStatus(userId, task.id, "done")}
              className="mt-0.5 shrink-0"
            >
              <Circle className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </button>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium text-white truncate">
                {task.title}
              </h4>
              <div className="flex items-center text-xs text-muted-foreground mt-1 gap-2">
                <span className="truncate">{task.course}</span>
                <span>•</span>
                <span className={cn("flex items-center gap-1", task.priority === 'high' && "text-rose-400 font-medium")}>
                  <Clock className="w-3 h-3" />
                  {task.date}
                </span>
              </div>
            </div>
          </div>
        ))}

        {upcomingTasks.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-muted-foreground text-sm opacity-60">
            <CheckCircle2 className="w-10 h-10 mb-2 opacity-50" />
            <p>You're all caught up!</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
