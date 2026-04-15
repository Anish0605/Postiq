import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  Settings,
  Sparkles,
  RefreshCw,
  Type,
  Radar,
  FileText,
  Mail,
  ChevronLeft,
  ChevronRight,
  Menu,
  X
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarProps {
  children: React.ReactNode;
}

export function SidebarLayout({ children }: SidebarProps) {
  const [location] = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const navigation = [
    {
      title: "Overview",
      items: [
        { name: "Dashboard", href: "/", icon: LayoutDashboard },
      ]
    },
    {
      title: "Content Studio",
      items: [
        { name: "Rephraser", href: "/studio/rephraser", icon: RefreshCw },
        { name: "Hook Generator", href: "/studio/hooks", icon: Sparkles },
        { name: "Formatter", href: "/studio/formatter", icon: Type },
      ]
    },
    {
      title: "Career Copilot",
      items: [
        { name: "Opportunity Radar", href: "/career/radar", icon: Radar },
        { name: "Resume Match", href: "/career/resume", icon: FileText },
        { name: "Outreach Generator", href: "/career/outreach", icon: Mail },
      ]
    },
    {
      title: "Preferences",
      items: [
        { name: "Settings", href: "/settings", icon: Settings },
      ]
    }
  ];

  const SidebarContent = () => (
    <>
      <div className="h-[72px] flex items-center px-5 border-b border-slate-200/60 dark:border-slate-800/60 justify-between shrink-0">
        {(!collapsed || mobileOpen) && (
          <Link href="/" className="flex items-center gap-3 font-extrabold text-[22px] tracking-tight text-slate-900 dark:text-white transition-opacity group">
              <img src="/logo.png" alt="Postiq Logo" className="w-9 h-9 object-contain drop-shadow-sm group-hover:scale-105 transition-transform duration-300" />
              Postiq
            </Link>
        )}
        {(collapsed && !mobileOpen) && (
           <Link href="/" className="w-9 h-9 rounded-xl bg-brand-gradient text-white flex items-center justify-center text-sm mx-auto font-bold shadow-md shadow-brand-violet/20 hover:shadow-brand-violet/40 hover:scale-105 transition-all duration-300">
               P
             </Link>
        )}
        
        {mobileOpen && (
          <button onClick={() => setMobileOpen(false)} className="md:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-xl transition-colors">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto py-6 scrollbar-thin">
        {navigation.map((group, i) => (
          <div key={i} className="mb-8">
            {(!collapsed || mobileOpen) && (
              <h4 className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.15em] mb-3 px-6">
                {group.title}
              </h4>
            )}
            <nav className="space-y-1.5 px-3">
              {group.items.map((item) => {
                const isActive = location === item.href || 
                                (item.href !== "/" && location.startsWith(item.href));
                return (
                  <Link key={item.name} href={item.href} className={cn(
                        "flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] font-medium transition-all duration-200 group relative",
                        isActive 
                          ? "bg-slate-100/80 dark:bg-slate-800/80 text-slate-900 dark:text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.5)] dark:shadow-none" 
                          : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/40 hover:text-slate-900 dark:hover:text-slate-200",
                        (collapsed && !mobileOpen) && "justify-center px-0"
                      )}
                      title={(collapsed && !mobileOpen) ? item.name : undefined}
                    >
                      {isActive && (
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-brand-gradient rounded-r-full" />
                      )}
                      <item.icon className={cn(
                        "w-[18px] h-[18px] shrink-0 transition-all duration-200",
                        isActive 
                          ? "text-brand-blue" 
                          : "text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300"
                      )} />
                      {(!collapsed || mobileOpen) && <span>{item.name}</span>}
                    </Link>
                );
              })}
            </nav>
          </div>
        ))}
      </div>
      
      {!mobileOpen && (
        <div className="p-4 border-t border-slate-200/60 dark:border-slate-800/60 shrink-0">
          <button 
            onClick={() => setCollapsed(!collapsed)}
            className="flex items-center justify-center w-full p-2.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-600 dark:hover:text-slate-300 rounded-xl transition-all duration-200"
          >
            {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          </button>
        </div>
      )}
    </>
  );

  return (
    <div className="flex h-screen bg-[#F8FAFC] dark:bg-slate-950 font-sans selection:bg-brand-blue/20">
      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-[72px] bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200/60 dark:border-slate-800/60 z-50 flex items-center px-4">
        <button 
          onClick={() => setMobileOpen(true)}
          className="p-2.5 -ml-2 text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
        >
          <Menu className="w-6 h-6" />
        </button>
        <div className="flex-1 flex justify-center">
          <div className="flex items-center gap-2 font-extrabold text-[20px] tracking-tight text-slate-900 dark:text-white">
            <img src="/logo.png" alt="Postiq Logo" className="w-8 h-8 object-contain drop-shadow-sm" />
            Postiq
          </div>
        </div>
        <div className="w-[52px]" /> {/* Spacer for centering */}
      </div>

      {/* Desktop Sidebar */}
      <aside 
        className={cn(
          "hidden md:flex flex-col bg-white dark:bg-slate-900 border-r border-slate-200/60 dark:border-slate-800/60 transition-all duration-300 z-20 relative",
          collapsed ? "w-[88px]" : "w-[280px]"
        )}
      >
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-50 transition-opacity"
          onClick={() => setMobileOpen(false)}
        >
          <div 
            className="absolute top-0 left-0 bottom-0 w-[280px] bg-white dark:bg-slate-900 shadow-2xl flex flex-col"
            onClick={e => e.stopPropagation()}
          >
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden pt-[72px] md:pt-0 relative bg-[#F8FAFC] dark:bg-slate-950">
        <div className="flex-1 overflow-y-auto relative z-10 p-4 md:p-8 lg:p-10">
          <div className="max-w-[1200px] mx-auto w-full">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
