import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type DayOfWeek = "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday";

export type ClassEvent = {
  id: string;
  courseName: string;
  day: DayOfWeek;
  startTime: string; // "HH:MM" e.g., "09:00"
  endTime: string;   // "HH:MM" e.g., "10:30"
  location: string;
  color: string;     // tailwind color class
};

interface ScheduleState {
  scheduleByUser: Record<string, ClassEvent[]>;
  addEvent: (userId: string, event: Omit<ClassEvent, 'id'>) => void;
  deleteEvent: (userId: string, id: string) => void;
}

export const useScheduleStore = create<ScheduleState>()(
  persist(
    (set) => ({
      scheduleByUser: {},
      addEvent: (userId, event) => set((state) => {
        const userEvents = state.scheduleByUser[userId] || [];
        return { 
          scheduleByUser: {
            ...state.scheduleByUser,
            [userId]: [...userEvents, { ...event, id: Math.random().toString(36).substring(2, 9) }]
          }
        };
      }),
      deleteEvent: (userId, id) => set((state) => {
        const userEvents = state.scheduleByUser[userId] || [];
        return { 
          scheduleByUser: {
            ...state.scheduleByUser,
            [userId]: userEvents.filter(e => e.id !== id)
          }
        };
      }),
    }),
    {
      name: 'studysync-schedule',
    }
  )
);
