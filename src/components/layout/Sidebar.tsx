"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/useAuthStore";
import { 
  BarChart2, 
  Calendar, 
  CheckSquare, 
  BookOpen, 
  Settings,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  LogOut
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Dashboard", href: "/", icon: BarChart2 },
  { name: "Schedule", href: "/schedule", icon: Calendar },
  { name: "Tasks", href: "/tasks", icon: CheckSquare },
  { name: "Notes", href: "/notes", icon: BookOpen },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const [isExpanded, setIsExpanded] = useState(true);
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuthStore();

  return (
    <motion.aside
      initial={{ width: isExpanded ? 240 : 80 }}
      animate={{ width: isExpanded ? 240 : 80 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="h-full z-20 flex flex-col glass border-r border-white/5 relative"
    >
      <div className="h-16 flex items-center px-4 border-b border-white/5 shrink-0">
        <div className="flex items-center gap-2 overflow-hidden whitespace-nowrap">
          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5 text-primary" />
          </div>
          <motion.span 
            initial={{ opacity: isExpanded ? 1 : 0 }}
            animate={{ opacity: isExpanded ? 1 : 0 }}
            transition={{ duration: 0.2 }}
            className="font-bold text-lg text-white"
          >
            StudySync
          </motion.span>
        </div>
      </div>

      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="absolute -right-3 top-20 bg-background border border-white/10 rounded-full p-1 text-muted-foreground hover:text-white hover:bg-white/5 transition-colors z-30"
      >
        {isExpanded ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
      </button>

      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto scrollbar-hide">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.name} href={item.href}>
              <div
                className={cn(
                  "flex items-center px-3 py-2.5 rounded-lg transition-all duration-200 group overflow-hidden whitespace-nowrap relative",
                  isActive 
                    ? "text-white bg-white/10" 
                    : "text-muted-foreground hover:bg-white/5 hover:text-white"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent border-l-2 border-primary rounded-lg"
                    initial={false}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <item.icon className="w-5 h-5 shrink-0 z-10" />
                <motion.span
                  initial={{ opacity: isExpanded ? 1 : 0, x: isExpanded ? 0 : -10 }}
                  animate={{ opacity: isExpanded ? 1 : 0, x: isExpanded ? 0 : -10 }}
                  transition={{ duration: 0.2 }}
                  className="ml-3 font-medium z-10"
                >
                  {item.name}
                </motion.span>
              </div>
            </Link>
          );
        })}
      </nav>
      
      <div className="p-4 border-t border-white/5 space-y-3">
        <div className="flex items-center overflow-hidden whitespace-nowrap">
           <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-violet-500 to-fuchsia-500 shrink-0 border border-white/10 flex items-center justify-center font-bold text-white shadow-[0_0_15px_rgba(139,92,246,0.5)]">
             {user?.name?.[0]?.toUpperCase() || "U"}
           </div>
           <motion.div 
             initial={{ opacity: isExpanded ? 1 : 0 }}
             animate={{ opacity: isExpanded ? 1 : 0 }}
             className="ml-3"
           >
             <p className="text-sm font-medium text-white truncate max-w-[120px]">{user?.name || "Student"}</p>
             <p className="text-xs text-muted-foreground truncate max-w-[120px]">{user?.course || "Major unset"}</p>
           </motion.div>
        </div>
        
        <motion.button
          initial={{ opacity: isExpanded ? 1 : 0, height: isExpanded ? "auto" : 0 }}
          animate={{ opacity: isExpanded ? 1 : 0, height: isExpanded ? "auto" : 0 }}
          onClick={() => { logout(); router.push('/login'); }}
          className="w-full flex items-center justify-center gap-2 text-xs font-medium text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 py-2 rounded-lg transition-colors overflow-hidden"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {isExpanded && <span>Sign out</span>}
        </motion.button>
      </div>
    </motion.aside>
  );
}
