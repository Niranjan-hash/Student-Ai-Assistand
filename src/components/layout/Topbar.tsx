"use client";

import { usePathname } from "next/navigation";
import { Bell, Search } from "lucide-react";

export function Topbar() {
  const pathname = usePathname();
  
  // Basic logic to determine clear title from path
  let title = "Dashboard";
  if (pathname.includes("schedule")) title = "Class Schedule";
  if (pathname.includes("tasks")) title = "Task Management";
  if (pathname.includes("notes")) title = "Smart Notes";
  if (pathname.includes("settings")) title = "Settings";

  return (
    <header className="h-16 glass border-b border-white/5 flex items-center justify-between px-6 z-10 shrink-0 relative">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-semibold text-white tracking-tight">{title}</h1>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="relative group hidden md:block">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Ask AI or search..." 
            className="bg-black/20 border border-white/10 rounded-full pl-9 pr-4 py-1.5 text-sm w-64 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all text-white placeholder:text-muted-foreground"
          />
        </div>
        
        <button className="relative p-2 rounded-full hover:bg-white/10 transition-colors text-muted-foreground hover:text-white">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full border border-[var(--background)] animate-pulse"></span>
        </button>
      </div>
    </header>
  );
}
