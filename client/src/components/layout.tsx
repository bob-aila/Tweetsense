import { Link, useLocation } from "wouter";
import { LayoutDashboard, Activity, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const navItems = [
    { href: "/", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/analysis", icon: MessageSquare, label: "Manual Analysis" },
    { href: "/live", icon: Activity, label: "Live Monitor" },
  ];

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden selection:bg-primary/20">
      {/* Sidebar */}
      <aside className="w-64 border-r border-sidebar-border bg-sidebar flex flex-col">
        <div className="p-6 border-b border-sidebar-border">
          <h1 className="text-xl font-bold tracking-tight flex items-center gap-2">
            <span className="text-primary">✦</span> SentimentAI
          </h1>
          <p className="text-xs text-muted-foreground mt-1">Twitter & Reddit Analytics</p>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.href;
            
            return (
              <Link key={item.href} href={item.href} className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium transition-all duration-200 cursor-pointer",
                  isActive 
                    ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm border border-sidebar-border/50" 
                    : "text-muted-foreground hover:text-foreground hover:bg-sidebar-accent/50"
                )}>
                  <Icon className={cn("h-4 w-4", isActive ? "text-primary" : "text-muted-foreground")} />
                  {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-sidebar-border">
          <div className="bg-card/50 rounded-lg p-3 border border-border text-xs text-muted-foreground">
            <p className="font-medium text-foreground mb-1">System Status</p>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              <span>Spark Cluster: Online</span>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              <span>API Gateway: Connected</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto bg-background/50 relative">
        {/* Background Grid/Gradient for aesthetic */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        <div className="absolute inset-0 bg-radial-gradient(circle at 50% 0%, rgba(var(--primary), 0.1), transparent 70%) pointer-events-none" />
        
        <div className="relative p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
