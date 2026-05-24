"use client";

import { useState } from "react";
import { Plus, X, Calendar as CalendarIcon, Clock, MapPin, Trash2 } from "lucide-react";
import { useAuthStore } from "@/stores/useAuthStore";
import { useScheduleStore, ClassEvent, DayOfWeek } from "@/stores/useScheduleStore";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const DAYS: DayOfWeek[] = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

export default function SchedulePage() {
  const { user } = useAuthStore();
  const userId = user?.id || '';
  const { scheduleByUser, addEvent, deleteEvent } = useScheduleStore();
  const events = scheduleByUser[userId] || [];

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [courseName, setCourseName] = useState("");
  const [day, setDay] = useState<DayOfWeek>("Monday");
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("10:00");
  const [location, setLocation] = useState("");
  const [color, setColor] = useState("bg-blue-500/20 text-blue-400 border-blue-500/30");

  const colors = [
    "bg-blue-500/20 text-blue-400 border-blue-500/30",
    "bg-purple-500/20 text-purple-400 border-purple-500/30",
    "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    "bg-rose-500/20 text-rose-400 border-rose-500/30",
    "bg-amber-500/20 text-amber-400 border-amber-500/30"
  ];

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId || !courseName) return;
    addEvent(userId, { courseName, day, startTime, endTime, location, color });
    setCourseName("");
    setLocation("");
    setIsModalOpen(false);
  };

  if (!user) return null;

  return (
    <div className="flex flex-col h-full gap-6">
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Class Schedule</h2>
          <p className="text-muted-foreground mt-1">Manage your weekly classes and study blocks.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-xl transition-colors font-medium text-sm"
        >
          <Plus className="w-4 h-4" /> Add Event
        </button>
      </div>

      <div className="flex-1 glass-card rounded-2xl border border-white/5 bg-black/20 overflow-hidden flex flex-col">
        {/* Days Header */}
        <div className="grid grid-cols-5 border-b border-white/5 bg-white/5 shrink-0">
          {DAYS.map(d => (
            <div key={d} className="p-4 text-center font-medium text-white/80 border-r border-white/5 last:border-r-0">
              {d}
            </div>
          ))}
        </div>
        
        {/* Schedule Grid */}
        <div className="grid grid-cols-5 flex-1 relative overflow-hidden">
          {DAYS.map((d) => (
            <div key={d} className="border-r border-white/5 last:border-r-0 p-3 flex flex-col gap-3 min-h-0 overflow-y-auto">
              {events
                .filter(e => e.day === d)
                .sort((a, b) => a.startTime.localeCompare(b.startTime))
                .map(event => (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    key={event.id}
                    className={cn(
                      "p-3 rounded-xl border relative group cursor-default transition-all hover:bg-white/5 shadow-sm", 
                      event.color
                    )}
                  >
                    <button 
                      onClick={() => deleteEvent(userId, event.id)}
                      className="absolute right-2 top-2 p-1 bg-black/40 text-white/70 hover:text-rose-400 rounded-md opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                    <h4 className="font-semibold text-sm mb-1">{event.courseName}</h4>
                    <div className="flex items-center gap-1.5 text-xs opacity-80 mb-1">
                      <Clock className="w-3 h-3" />
                      <span>{event.startTime} - {event.endTime}</span>
                    </div>
                    {event.location && (
                      <div className="flex items-center gap-1.5 text-xs opacity-80 mt-2">
                        <MapPin className="w-3 h-3" />
                        <span className="truncate">{event.location}</span>
                      </div>
                    )}
                  </motion.div>
              ))}
              {events.filter(e => e.day === d).length === 0 && (
                <div className="flex-1 flex items-center justify-center text-white/10">
                   <span className="text-xs">No classes</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Add Event Modal */}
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
              <h2 className="text-xl font-semibold text-white mb-6">Add Event to Schedule</h2>
              <form onSubmit={handleAddEvent} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-sm text-white/80">Course/Event Name</label>
                  <input required value={courseName} onChange={e => setCourseName(e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-primary/50 focus:outline-none" placeholder="e.g. Physics 101" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1 text-white">
                    <label className="text-sm text-white/80">Day</label>
                    <select value={day} onChange={e => setDay(e.target.value as DayOfWeek)} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-primary/50 focus:outline-none [&>option]:bg-zinc-900">
                      {DAYS.map(d => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm text-white/80">Location</label>
                    <input value={location} onChange={e => setLocation(e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-primary/50 focus:outline-none" placeholder="Room 402" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-sm text-white/80">Start Time</label>
                    <input type="time" required value={startTime} onChange={e => setStartTime(e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-primary/50 focus:outline-none style-time-picker" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm text-white/80">End Time</label>
                    <input type="time" required value={endTime} onChange={e => setEndTime(e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-primary/50 focus:outline-none style-time-picker" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-white/80">Color Marker</label>
                  <div className="flex gap-2">
                    {colors.map(c => (
                      <button 
                        key={c} type="button" onClick={() => setColor(c)}
                        className={cn("w-8 h-8 rounded-full border-2 transition-transform", c.split(" ")[0].replace("/20", ""), color === c ? "scale-110 border-white" : "border-transparent opacity-50")}
                      />
                    ))}
                  </div>
                </div>
                <button type="submit" className="w-full py-2.5 mt-2 bg-primary hover:bg-primary/90 text-white rounded-xl font-medium transition-colors">
                  Add to Schedule
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
