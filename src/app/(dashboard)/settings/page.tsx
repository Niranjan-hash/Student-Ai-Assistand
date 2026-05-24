"use client";

import { useTheme } from "next-themes";
import { useState, useEffect } from "react";
import { Moon, Sun, Monitor, Bell, Shield, Paintbrush, User, Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/useAuthStore";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { user, updateProfile } = useAuthStore();
  const [mounted, setMounted] = useState(false);
  const [notifications, setNotifications] = useState(true);

  // Profile form state
  const [nameValue, setNameValue] = useState(user?.name || "");
  const [courseValue, setCourseValue] = useState(user?.course || "");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setMounted(true);
    setNameValue(user?.name || "");
    setCourseValue(user?.course || "");
  }, [user]);

  if (!mounted) return null;

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await new Promise(r => setTimeout(r, 500)); // simulate save delay
    updateProfile({ name: nameValue, course: courseValue });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const Toggle = ({ value, onChange }: { value: boolean; onChange: () => void }) => (
    <button
      type="button"
      onClick={onChange}
      className={cn(
        "relative w-12 h-6 rounded-full transition-colors duration-200 shrink-0",
        value ? "bg-primary" : "bg-white/10"
      )}
    >
      <span className={cn(
        "absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200",
        value ? "translate-x-6" : "translate-x-0"
      )} />
    </button>
  );

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-6 pb-10">
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight">Settings</h2>
        <p className="text-muted-foreground mt-1">Manage your profile, theme, and preferences.</p>
      </div>

      {/* Profile Section */}
      <section className="glass-card p-6 rounded-2xl border border-white/5 space-y-5">
        <div className="flex items-center gap-3 border-b border-white/5 pb-4">
          <div className="p-2 bg-violet-500/20 rounded-lg">
            <User className="w-5 h-5 text-violet-400" />
          </div>
          <h3 className="text-lg font-medium text-white">Profile</h3>
        </div>

        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-1 space-y-1">
              <label className="text-sm text-white/70">Display Name</label>
              <input
                type="text"
                value={nameValue}
                onChange={e => setNameValue(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-primary/50 transition-all"
                placeholder="Your name"
              />
            </div>
            <div className="flex-1 space-y-1">
              <label className="text-sm text-white/70">Major / Course</label>
              <input
                type="text"
                value={courseValue}
                onChange={e => setCourseValue(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-primary/50 transition-all"
                placeholder="e.g. Computer Science"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm text-white/70">Email</label>
            <input
              type="email"
              value={user?.email || ""}
              disabled
              className="w-full bg-black/20 border border-white/5 rounded-xl px-4 py-2.5 text-white/40 cursor-not-allowed"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 bg-primary hover:bg-primary/90 disabled:opacity-70 text-white px-5 py-2.5 rounded-xl font-medium text-sm transition-colors"
          >
            {saving ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : saved ? (
              <><Check className="w-4 h-4" /> Saved!</>
            ) : (
              "Save Changes"
            )}
          </button>
        </form>
      </section>

      {/* Appearance */}
      <section className="glass-card p-6 rounded-2xl border border-white/5 space-y-5">
        <div className="flex items-center gap-3 border-b border-white/5 pb-4">
          <div className="p-2 bg-primary/20 rounded-lg">
            <Paintbrush className="w-5 h-5 text-primary" />
          </div>
          <h3 className="text-lg font-medium text-white">Appearance</h3>
        </div>

        <div>
          <p className="text-sm font-medium text-white mb-3">Color Theme</p>
          <div className="flex gap-3">
            {[
              { id: "dark", label: "Dark", Icon: Moon },
              { id: "system", label: "System", Icon: Monitor },
            ].map(({ id, label, Icon }) => (
              <button
                key={id}
                onClick={() => setTheme(id)}
                className={cn(
                  "flex flex-col items-center gap-2 p-4 rounded-xl border transition-all w-28",
                  theme === id
                    ? "bg-primary/20 border-primary text-white"
                    : "bg-black/20 border-white/10 text-white/60 hover:bg-white/5"
                )}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-medium">{label}</span>
              </button>
            ))}
            <button
              disabled
              title="Coming soon"
              className="flex flex-col items-center gap-2 p-4 rounded-xl border border-white/5 bg-black/10 opacity-40 cursor-not-allowed w-28"
            >
              <Sun className="w-5 h-5 text-white/40" />
              <span className="text-xs font-medium text-white/40">Light</span>
            </button>
          </div>
        </div>
      </section>

      {/* Notifications */}
      <section className="glass-card p-6 rounded-2xl border border-white/5 space-y-5">
        <div className="flex items-center gap-3 border-b border-white/5 pb-4">
          <div className="p-2 bg-secondary/20 rounded-lg">
            <Bell className="w-5 h-5 text-secondary" />
          </div>
          <h3 className="text-lg font-medium text-white">Notifications</h3>
        </div>

        <div className="space-y-4">
          {[
            { label: "Task Reminders", desc: "Get notified before task deadlines." },
            { label: "Class Alerts", desc: "Receive alerts before your scheduled classes." },
            { label: "Weekly Summary", desc: "Get a weekly digest of your progress." },
          ].map(({ label, desc }) => (
            <div key={label} className="flex items-center justify-between gap-4">
              <div>
                <p className="font-medium text-white text-sm">{label}</p>
                <p className="text-xs text-muted-foreground">{desc}</p>
              </div>
              <Toggle value={notifications} onChange={() => setNotifications(v => !v)} />
            </div>
          ))}
        </div>
      </section>

      {/* Account */}
      <section className="glass-card p-6 rounded-2xl border border-white/5 space-y-4">
        <div className="flex items-center gap-3 border-b border-white/5 pb-4">
          <div className="p-2 bg-emerald-500/20 rounded-lg">
            <Shield className="w-5 h-5 text-emerald-400" />
          </div>
          <h3 className="text-lg font-medium text-white">Account</h3>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-white">Account ID</p>
            <p className="text-xs text-muted-foreground font-mono">{user?.id || "—"}</p>
          </div>
          <span className="text-xs bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-1 rounded-full">Active</span>
        </div>
      </section>
    </div>
  );
}
