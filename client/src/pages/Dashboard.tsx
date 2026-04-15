import { 
  Radar, 
  FileText, 
  Briefcase, 
  TrendingUp, 
  Zap, 
  Activity,
  ArrowUpRight,
  ChevronRight,
  MessageSquarePlus,
  PenTool
} from "lucide-react";
import { Link } from "wouter";

export default function Dashboard() {
  const stats = [
    {
      label: "Jobs Scanned",
      value: "1,284",
      change: "+12.5%",
      icon: Radar,
      color: "text-brand-blue",
      bgColor: "bg-blue-50 dark:bg-blue-900/20"
    },
    {
      label: "Posts Generated",
      value: "142",
      change: "+28.4%",
      icon: MessageSquarePlus,
      color: "text-brand-purple",
      bgColor: "bg-purple-50 dark:bg-purple-900/20"
    },
    {
      label: "High Matches (>80%)",
      value: "42",
      change: "+4.1%",
      icon: TrendingUp,
      color: "text-emerald-500",
      bgColor: "bg-emerald-50 dark:bg-emerald-900/20"
    },
    {
      label: "Active Alerts",
      value: "3",
      change: "0%",
      icon: Activity,
      color: "text-brand-cyan",
      bgColor: "bg-cyan-50 dark:bg-cyan-900/20"
    }
  ];

  return (
    <div className="w-full animate-in fade-in duration-500 pb-20">
      {/* Hero Header Section */}
      <div className="mb-12 relative">
        <div className="absolute -top-10 -left-10 w-64 h-64 bg-brand-blue/10 rounded-full blur-[100px] -z-10" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-purple/10 rounded-full blur-[100px] -z-10" />
        
        <h1 className="text-[40px] leading-[1.1] font-extrabold tracking-tight text-slate-900 dark:text-white mb-3">
          Welcome back, <span className="text-brand-gradient">Alex</span>
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl font-medium">
          Track your career growth, discover new opportunities, and manage your content performance in one unified workspace.
        </p>

        {/* Hero CTA Buttons */}
        <div className="flex flex-wrap items-center gap-4 mt-8">
          <Link href="/studio/rephraser" className="hover-glow relative group overflow-hidden rounded-2xl bg-slate-900 dark:bg-white px-6 py-3.5 text-white dark:text-slate-900 font-semibold shadow-[0_1px_2px_rgba(0,0,0,0.05),0_8px_16px_-4px_rgba(0,0,0,0.1)] flex items-center gap-2.5 transition-all">
              <div className="absolute inset-0 bg-brand-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10 flex items-center gap-2.5 group-hover:text-white">
                <PenTool className="w-5 h-5 text-slate-400 group-hover:text-white/80 transition-colors" />
                Generate Content
              </div>
            </Link>
          
          <Link href="/career/radar" className="glass-card rounded-2xl px-6 py-3.5 text-slate-700 dark:text-slate-200 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all flex items-center gap-2.5 group shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)]">
              <Radar className="w-5 h-5 text-brand-blue group-hover:scale-110 transition-transform duration-300" />
              Scan Jobs
            </Link>
          
          <Link href="/career/resume" className="glass-card rounded-2xl px-6 py-3.5 text-slate-700 dark:text-slate-200 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all flex items-center gap-2.5 group shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)]">
              <FileText className="w-5 h-5 text-brand-violet group-hover:scale-110 transition-transform duration-300" />
              Tailor Resume
            </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
        {stats.map((stat, i) => (
          <div 
            key={i} 
            className="glass-card rounded-[24px] p-6 transition-all duration-300 hover:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.1)] hover:-translate-y-1 group"
          >
            <div className="flex items-center justify-between mb-5">
              <div className={`w-12 h-12 rounded-[14px] flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${stat.bgColor}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div className="flex items-center gap-1 text-[13px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 px-2.5 py-1 rounded-lg">
                <ArrowUpRight className="w-3.5 h-3.5" />
                {stat.change}
              </div>
            </div>
            <div>
              <h3 className="text-[32px] leading-tight font-extrabold text-slate-900 dark:text-white mb-1.5 tracking-tight">
                {stat.value}
              </h3>
              <p className="text-slate-500 dark:text-slate-400 font-medium text-[15px]">
                {stat.label}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Quick Actions */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-[22px] font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2.5">
              Quick Actions
            </h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Link href="/career/radar" className="glass-card group flex flex-col p-7 rounded-[24px] transition-all duration-300 hover:shadow-[0_8px_30px_-12px_rgba(47,115,232,0.15)] hover:-translate-y-1 hover:border-brand-blue/30 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/5 rounded-full blur-[40px] -mr-16 -mt-16 transition-opacity group-hover:opacity-100 opacity-0" />
                <div className="w-12 h-12 rounded-[14px] bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <Radar className="w-6 h-6 text-brand-blue" />
                </div>
                <h3 className="font-bold text-[17px] text-slate-900 dark:text-white mb-2">Scan Opportunities</h3>
                <p className="text-[14px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed">Find high-match jobs based on your updated preferences.</p>
              </Link>
            
            <Link href="/career/resume" className="glass-card group flex flex-col p-7 rounded-[24px] transition-all duration-300 hover:shadow-[0_8px_30px_-12px_rgba(179,62,244,0.15)] hover:-translate-y-1 hover:border-brand-purple/30 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-purple/5 rounded-full blur-[40px] -mr-16 -mt-16 transition-opacity group-hover:opacity-100 opacity-0" />
                <div className="w-12 h-12 rounded-[14px] bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <FileText className="w-6 h-6 text-brand-purple" />
                </div>
                <h3 className="font-bold text-[17px] text-slate-900 dark:text-white mb-2">Tailor Resume</h3>
                <p className="text-[14px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed">Analyze your CV against specific job descriptions.</p>
              </Link>

            <Link href="/studio/rephraser" className="glass-card group flex flex-col p-7 rounded-[24px] transition-all duration-300 hover:shadow-[0_8px_30px_-12px_rgba(35,196,248,0.15)] hover:-translate-y-1 hover:border-brand-cyan/30 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-cyan/5 rounded-full blur-[40px] -mr-16 -mt-16 transition-opacity group-hover:opacity-100 opacity-0" />
                <div className="w-12 h-12 rounded-[14px] bg-cyan-50 dark:bg-cyan-900/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <Briefcase className="w-6 h-6 text-brand-cyan" />
                </div>
                <h3 className="font-bold text-[17px] text-slate-900 dark:text-white mb-2">Write LinkedIn Post</h3>
                <p className="text-[14px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed">Draft a viral career update optimized for engagement.</p>
              </Link>

            <Link href="/settings" className="glass-card group flex flex-col p-7 rounded-[24px] transition-all duration-300 hover:shadow-[0_8px_30px_-12px_rgba(108,70,232,0.15)] hover:-translate-y-1 hover:border-brand-violet/30 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-violet/5 rounded-full blur-[40px] -mr-16 -mt-16 transition-opacity group-hover:opacity-100 opacity-0" />
                <div className="w-12 h-12 rounded-[14px] bg-violet-50 dark:bg-violet-900/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <Activity className="w-6 h-6 text-brand-violet" />
                </div>
                <h3 className="font-bold text-[17px] text-slate-900 dark:text-white mb-2">Manage Alerts</h3>
                <p className="text-[14px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed">Configure your Telegram and email notifications.</p>
              </Link>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-[22px] font-bold tracking-tight text-slate-900 dark:text-white">Recent Activity</h2>
            <button className="text-[13px] font-semibold text-brand-blue hover:text-brand-violet transition-colors flex items-center gap-1 group">
              View All
              <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
          
          <div className="glass-card rounded-[24px] overflow-hidden p-2">
            <div className="flex flex-col gap-1">
              {[
                { title: "Matched with Frontend Role at Stripe", time: "2 hours ago", icon: Radar, color: "text-brand-blue", bg: "bg-blue-50 dark:bg-blue-900/20" },
                { title: "Resume tailored for Vercel", time: "5 hours ago", icon: FileText, color: "text-brand-purple", bg: "bg-purple-50 dark:bg-purple-900/20" },
                { title: "LinkedIn post went viral (2.4k views)", time: "1 day ago", icon: TrendingUp, color: "text-brand-cyan", bg: "bg-cyan-50 dark:bg-cyan-900/20" },
                { title: "Alert settings updated", time: "2 days ago", icon: Activity, color: "text-brand-violet", bg: "bg-violet-50 dark:bg-violet-900/20" },
                { title: "Generated outreach template", time: "3 days ago", icon: Mail, color: "text-slate-500", bg: "bg-slate-100 dark:bg-slate-800" },
              ].map((activity, i) => (
                <div key={i} className="flex items-start gap-4 p-4 rounded-[16px] hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all duration-200 cursor-pointer group">
                  <div className={`w-11 h-11 rounded-[12px] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 ${activity.bg}`}>
                    <activity.icon className={`w-5 h-5 ${activity.color}`} />
                  </div>
                  <div className="flex-1 pt-0.5">
                    <p className="font-semibold text-[15px] text-slate-900 dark:text-white leading-tight mb-1 group-hover:text-brand-blue transition-colors">{activity.title}</p>
                    <p className="text-[13px] font-medium text-slate-500 dark:text-slate-400">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
// Adding Mail import
import { Mail } from "lucide-react";
