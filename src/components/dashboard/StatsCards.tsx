"use client";

import { motion, Variants } from "framer-motion";
import { BookOpen, Target, Clock, Zap } from "lucide-react";
import { useTaskStore } from "@/stores/useTaskStore";
import { useScheduleStore } from "@/stores/useScheduleStore";
import { useNoteStore } from "@/stores/useNoteStore";
import { useAuthStore } from "@/stores/useAuthStore";

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export function StatsCards() {
  const { user } = useAuthStore();
  const userId = user?.id || '';
  const { tasksByUser } = useTaskStore();
  const { scheduleByUser } = useScheduleStore();
  const { notesByUser } = useNoteStore();

  const tasks = tasksByUser[userId] || [];
  const events = scheduleByUser[userId] || [];
  const notes = notesByUser[userId] || [];

  const doneTasks = tasks.filter(t => t.status === 'done').length;
  const totalTasks = tasks.length;
  const pendingTasks = tasks.filter(t => t.status !== 'done').length;
  const totalClasses = events.length;

  const stats = [
    {
      label: "Tasks Completed",
      value: `${doneTasks}/${totalTasks}`,
      change: `${pendingTasks} pending`,
      positive: pendingTasks === 0,
      icon: Target,
      color: "text-blue-400",
      bg: "bg-blue-400/10"
    },
    {
      label: "Pending Tasks",
      value: String(pendingTasks),
      change: pendingTasks > 0 ? `${pendingTasks} to do` : "All clear!",
      positive: pendingTasks === 0,
      icon: Zap,
      color: "text-amber-400",
      bg: "bg-amber-400/10"
    },
    {
      label: "Classes Scheduled",
      value: String(totalClasses),
      change: totalClasses > 0 ? `This week` : "Add classes",
      positive: totalClasses > 0,
      icon: Clock,
      color: "text-emerald-400",
      bg: "bg-emerald-400/10"
    },
    {
      label: "Total Notes",
      value: String(notes.length),
      change: notes.length > 0 ? "In editor" : "Create a note",
      positive: notes.length > 0,
      icon: BookOpen,
      color: "text-purple-400",
      bg: "bg-purple-400/10"
    },
  ];

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6"
    >
      {stats.map((stat, i) => (
        <motion.div
          key={i}
          variants={item}
          className="glass-card rounded-2xl p-5 relative overflow-hidden group"
        >
          <div className="flex justify-between items-start mb-4 relative z-10">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">{stat.label}</p>
              <h3 className="text-3xl font-bold text-white">{stat.value}</h3>
            </div>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
              <stat.icon className="w-5 h-5" />
            </div>
          </div>
          <p className={`text-sm font-medium relative z-10 ${stat.positive ? 'text-emerald-400' : 'text-amber-400'}`}>
            {stat.change}
          </p>

          <div className="absolute -right-6 -bottom-6 opacity-5 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none">
            <stat.icon className="w-32 h-32" />
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
