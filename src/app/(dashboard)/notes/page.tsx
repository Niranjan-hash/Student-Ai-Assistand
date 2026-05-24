"use client";

import { useState } from "react";
import { Plus, Trash2, Edit3, Type } from "lucide-react";
import { useAuthStore } from "@/stores/useAuthStore";
import { useNoteStore, Note } from "@/stores/useNoteStore";
import { cn } from "@/lib/utils";

export default function NotesPage() {
  const { user } = useAuthStore();
  const userId = user?.id || '';
  const { notesByUser, addNote, updateNote, deleteNote } = useNoteStore();
  
  const notes = notesByUser[userId] || [];
  const [activeNoteId, setActiveNoteId] = useState<string | null>(notes[0]?.id || null);

  const activeNote = notes.find(n => n.id === activeNoteId);

  const handleCreateNote = () => {
    if (!userId) return;
    addNote(userId, { title: "Untitled Note", content: "" });
    // Selection auto falls to newest note since it's prepended
  };

  const handleDelete = (id: string) => {
    if (!userId) return;
    deleteNote(userId, id);
    if (activeNoteId === id) setActiveNoteId(null);
  };

  if (!user) return null;

  return (
    <div className="flex h-[calc(100vh-8rem)] gap-6">
      {/* Sidebar List */}
      <div className="w-80 glass-card rounded-2xl flex flex-col overflow-hidden border border-white/5 shrink-0 bg-black/20">
        <div className="p-4 border-b border-white/5 flex items-center justify-between bg-white/5">
          <h2 className="font-semibold text-white">My Notes</h2>
          <button 
            onClick={handleCreateNote}
            className="p-1.5 rounded-lg bg-primary/20 text-primary hover:bg-primary/40 transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {notes.length === 0 && (
            <div className="text-center p-6 text-muted-foreground text-sm">
              <Type className="w-8 h-8 opacity-20 mx-auto mb-2" />
              <p>No notes yet</p>
            </div>
          )}
          {notes.map(note => (
            <div 
              key={note.id}
              onClick={() => setActiveNoteId(note.id)}
              className={cn(
                "p-3 rounded-xl cursor-pointer transition-all border group relative",
                activeNoteId === note.id 
                  ? "bg-primary/10 border-primary/50 text-white"
                  : "bg-black/20 border-white/5 text-muted-foreground hover:bg-white/5"
              )}
            >
              <h4 className="font-medium truncate pr-6">{note.title}</h4>
              <p className="text-xs opacity-60 truncate mt-1">
                {note.content || "Empty note..."}
              </p>
              
              <button 
                onClick={(e) => { e.stopPropagation(); handleDelete(note.id); }}
                className="absolute right-2 top-2 p-1.5 text-rose-400 opacity-0 group-hover:opacity-100 hover:bg-rose-400/20 rounded-md transition-all"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Editor Area */}
      <div className="flex-1 glass-card rounded-2xl border border-white/5 bg-black/40 flex flex-col overflow-hidden">
        {activeNote ? (
          <>
            <div className="p-6 border-b border-white/5 flex items-center bg-white/5">
              <input 
                type="text" 
                value={activeNote.title}
                onChange={e => updateNote(userId, activeNote.id, { title: e.target.value })}
                className="bg-transparent text-2xl font-bold text-white focus:outline-none w-full placeholder:text-white/20"
                placeholder="Note Title"
              />
              <span className="text-xs text-muted-foreground whitespace-nowrap shrink-0">
                Updated {new Date(activeNote.updatedAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
              </span>
            </div>
            <textarea 
              value={activeNote.content}
              onChange={e => updateNote(userId, activeNote.id, { content: e.target.value })}
              className="flex-1 w-full bg-transparent p-6 text-white/90 resize-none focus:outline-none placeholder:text-muted-foreground/50 text-lg leading-relaxed font-mono"
              placeholder="Start typing your markdown..."
            />
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground opacity-50">
            <Edit3 className="w-16 h-16 mb-4 opacity-20" />
            <p className="text-lg">Select a note or create a new one</p>
          </div>
        )}
      </div>
    </div>
  );
}
