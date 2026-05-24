import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Note = {
  id: string;
  title: string;
  content: string;
  updatedAt: string;
};

interface NoteState {
  notesByUser: Record<string, Note[]>;
  addNote: (userId: string, note: Omit<Note, 'id' | 'updatedAt'>) => void;
  updateNote: (userId: string, id: string, noteData: Partial<Note>) => void;
  deleteNote: (userId: string, id: string) => void;
}

export const useNoteStore = create<NoteState>()(
  persist(
    (set) => ({
      notesByUser: {},
      addNote: (userId, note) => set((state) => {
        const userNotes = state.notesByUser[userId] || [];
        return { 
          notesByUser: {
            ...state.notesByUser,
            [userId]: [{ 
              ...note, 
              id: Math.random().toString(36).substring(2, 9),
              updatedAt: new Date().toISOString()
            }, ...userNotes]
          }
        };
      }),
      updateNote: (userId, id, noteData) => set((state) => {
        const userNotes = state.notesByUser[userId] || [];
        return {
          notesByUser: {
            ...state.notesByUser,
            [userId]: userNotes.map(n => n.id === id ? { ...n, ...noteData, updatedAt: new Date().toISOString() } : n)
          }
        };
      }),
      deleteNote: (userId, id) => set((state) => {
        const userNotes = state.notesByUser[userId] || [];
        return { 
          notesByUser: {
            ...state.notesByUser,
            [userId]: userNotes.filter(n => n.id !== id)
          }
        };
      }),
    }),
    {
      name: 'studysync-notes',
    }
  )
);
