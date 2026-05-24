"use client";

import { useAuthStore } from "@/stores/useAuthStore";
import { useTaskStore } from "@/stores/useTaskStore";
import { StatsCards } from "@/components/dashboard/StatsCards";
import { ActivityChart } from "@/components/dashboard/ActivityChart";
import { UpcomingTasks } from "@/components/dashboard/UpcomingTasks";

export default function Home() {
  return <DashboardPage />;
}

function DashboardPage() {
  const { user } = useAuthStore();
  const { tasksByUser } = useTaskStore();
  const userId = user?.id || '';
  const tasks = tasksByUser[userId] || [];
  const pendingCount = tasks.filter(t => t.status !== 'done').length;

  const firstName = user?.name?.split(' ')[0] || 'Student';

  return (
    <div className="max-w-6xl mx-auto flex flex-col gap-6">
      <div className="mb-2">
        <h2 className="text-2xl font-bold text-white tracking-tight">
          Welcome back, {firstName}! 👋
        </h2>
        <p className="text-muted-foreground mt-1">
          {pendingCount > 0
            ? `You have ${pendingCount} pending task${pendingCount > 1 ? 's' : ''} — let's get them done!`
            : "You're all caught up! Great work today."}
        </p>
      </div>

      <StatsCards />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ActivityChart />
        </div>
        <div className="lg:col-span-1">
          <UpcomingTasks />
        </div>
      </div>
    </div>
  );
}
