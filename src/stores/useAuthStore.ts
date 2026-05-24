import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type User = {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  course?: string;
};

// Generates a stable, unique ID per email address
const emailToId = (email: string) => {
  let hash = 0;
  for (let i = 0; i < email.length; i++) {
    hash = (hash << 5) - hash + email.charCodeAt(i);
    hash |= 0;
  }
  return `u_${Math.abs(hash).toString(36)}`;
};

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, pass: string) => Promise<void>;
  signup: (name: string, email: string, pass: string) => Promise<void>;
  updateProfile: (data: Partial<Pick<User, 'name' | 'course'>>) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,

      login: async (email, pass) => {
        await new Promise((resolve) => setTimeout(resolve, 700));
        if (pass.length < 6) throw new Error("Password must be at least 6 characters");
        // Retrieve the account registered under this email
        const stored = typeof window !== 'undefined'
          ? localStorage.getItem(`studysync-user-${emailToId(email)}`)
          : null;
        if (!stored) throw new Error("No account found. Please sign up first.");
        const savedUser: User = JSON.parse(stored);
        set({ user: savedUser, isAuthenticated: true });
      },

      signup: async (name, email, pass) => {
        await new Promise((resolve) => setTimeout(resolve, 700));
        if (pass.length < 6) throw new Error("Password must be at least 6 characters");
        const id = emailToId(email);
        const newUser: User = { id, name, email, course: "Undeclared Major" };
        // Persist user data so login can retrieve it
        if (typeof window !== 'undefined') {
          localStorage.setItem(`studysync-user-${id}`, JSON.stringify(newUser));
        }
        set({ user: newUser, isAuthenticated: true });
      },

      updateProfile: (data) => set((state) => {
        if (!state.user) return state;
        const updated = { ...state.user, ...data };
        // Keep user record in sync
        if (typeof window !== 'undefined') {
          localStorage.setItem(`studysync-user-${updated.id}`, JSON.stringify(updated));
        }
        return { user: updated };
      }),

      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    { name: 'studysync-auth' }
  )
);
