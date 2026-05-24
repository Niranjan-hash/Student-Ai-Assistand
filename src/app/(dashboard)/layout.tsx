import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import { FloatingAIAssistant } from "@/components/FloatingAIAssistant";
import { AuthGuard } from "@/components/AuthGuard";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <div className="flex h-screen w-full overflow-hidden">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
          {/* Ambient Background Gradient for the main content area */}
          <div className="absolute top-0 right-0 -z-10 w-full h-full overflow-hidden pointer-events-none opacity-40">
            <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/20 blur-[120px] rounded-full"></div>
            <div className="absolute top-1/4 -left-20 w-72 h-72 bg-secondary/20 blur-[100px] rounded-full"></div>
          </div>
          
          <Topbar />
          <main className="flex-1 overflow-y-auto w-full p-6 relative z-0">
             {children}
          </main>
        </div>
      </div>
      <FloatingAIAssistant />
    </AuthGuard>
  );
}
