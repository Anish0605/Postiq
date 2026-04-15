import { useState } from "react";
import { 
  Radar, 
  MapPin, 
  Briefcase, 
  Search, 
  BellRing,
  Globe,
  MessageCircle,
  Save,
  Building2,
  ExternalLink,
  Bookmark,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";

const MOCK_JOBS = [
  {
    id: 1,
    company: "Stripe",
    role: "Senior Frontend Engineer",
    location: "Remote, US",
    matchScore: 94,
    postedAt: "2h ago",
    logo: "https://logo.clearbit.com/stripe.com",
    reasons: ["React expertise matches", "SaaS background preferred", "Remote position"],
    salary: "$160k - $210k"
  },
  {
    id: 2,
    company: "Vercel",
    role: "Fullstack Developer",
    location: "Remote, Global",
    matchScore: 88,
    postedAt: "5h ago",
    logo: "https://logo.clearbit.com/vercel.com",
    reasons: ["Next.js experience needed", "Startup mindset"],
    salary: "$150k - $190k"
  },
  {
    id: 3,
    company: "Discord",
    role: "Software Engineer, Web",
    location: "San Francisco, CA",
    matchScore: 82,
    postedAt: "1d ago",
    logo: "https://logo.clearbit.com/discord.com",
    reasons: ["TypeScript skills align", "UI/UX focus"],
    salary: "$140k - $180k"
  }
];

export default function OpportunityRadar() {
  const { toast } = useToast();
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [settings, setSettings] = useState({
    title: "Frontend Engineer",
    location: "Remote",
    keywords: "React, TypeScript, Next.js",
    isRemote: true,
    telegramId: ""
  });

  const handleSaveSettings = () => {
    toast({
      title: "Settings Saved",
      description: "Your opportunity radar configuration has been updated.",
    });
  };

  const handleSearch = () => {
    setIsSearching(true);
    setHasSearched(false);
    
    // Mock search delay
    setTimeout(() => {
      setIsSearching(false);
      setHasSearched(true);
      toast({
        title: "Scan Complete",
        description: `Found ${MOCK_JOBS.length} new opportunities matching your profile.`,
      });
    }, 2000);
  };

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2 flex items-center gap-3">
            <Radar className="w-8 h-8 text-blue-600" />
            Opportunity Radar
          </h1>
          <p className="text-muted-foreground text-lg">
            AI-powered job matching and automated outreach alerts.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={handleSaveSettings} className="gap-2">
            <Save className="w-4 h-4" />
            Save Alerts
          </Button>
          <Button onClick={handleSearch} disabled={isSearching} className="gap-2 bg-blue-600 hover:bg-blue-700">
            {isSearching ? <Radar className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            {isSearching ? "Scanning..." : "Scan Now"}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Settings */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <Search className="w-5 h-5 text-muted-foreground" />
              Search Parameters
            </h2>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Preferred Job Title</Label>
                <div className="relative">
                  <Briefcase className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
                  <Input 
                    id="title"
                    value={settings.title}
                    onChange={e => setSettings({...settings, title: e.target.value})}
                    className="pl-9"
                    placeholder="e.g. Full Stack Engineer"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <div className="relative">
                  <MapPin className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
                  <Input 
                    id="location"
                    value={settings.location}
                    onChange={e => setSettings({...settings, location: e.target.value})}
                    className="pl-9"
                    placeholder="e.g. San Francisco, CA"
                    disabled={settings.isRemote}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between p-3 border border-border rounded-lg bg-muted/20">
                <div className="space-y-0.5">
                  <Label className="text-sm font-medium flex items-center gap-2">
                    <Globe className="w-4 h-4" />
                    Remote Only
                  </Label>
                  <p className="text-xs text-muted-foreground">Only show remote-friendly roles</p>
                </div>
                <Switch 
                  checked={settings.isRemote}
                  onCheckedChange={checked => setSettings({...settings, isRemote: checked})}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="keywords">Must-Have Keywords</Label>
                <Textarea 
                  id="keywords"
                  value={settings.keywords}
                  onChange={e => setSettings({...settings, keywords: e.target.value})}
                  placeholder="React, Python, AWS..."
                  className="resize-none h-20"
                />
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <BellRing className="w-5 h-5 text-muted-foreground" />
              Telegram Alerts
            </h2>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="telegram">Telegram Chat ID</Label>
                <div className="relative">
                  <MessageCircle className="w-4 h-4 absolute left-3 top-3 text-blue-500" />
                  <Input 
                    id="telegram"
                    value={settings.telegramId}
                    onChange={e => setSettings({...settings, telegramId: e.target.value})}
                    className="pl-9"
                    placeholder="e.g. 123456789"
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Get instant alerts when a high-match job is found. Message @userinfobot on Telegram to get your ID.
                </p>
              </div>

              <Button variant="secondary" className="w-full gap-2">
                <AlertCircle className="w-4 h-4" />
                Test Alert
              </Button>
            </div>
          </div>
        </div>

        {/* Right Column: Results */}
        <div className="lg:col-span-2">
          
          {!hasSearched && !isSearching && (
            <div className="h-full min-h-[400px] border-2 border-dashed border-border rounded-xl flex flex-col items-center justify-center text-center p-8 bg-muted/10">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mb-4">
                <Radar className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Ready to scan</h3>
              <p className="text-muted-foreground max-w-md">
                Configure your search parameters on the left and hit "Scan Now" to find the best AI-matched opportunities across the web.
              </p>
            </div>
          )}

          {isSearching && (
            <div className="h-full min-h-[400px] border border-border rounded-xl flex flex-col items-center justify-center text-center p-8 bg-card shadow-sm">
              <div className="relative w-20 h-20 mb-6">
                <div className="absolute inset-0 rounded-full border-4 border-blue-100 dark:border-blue-900/30"></div>
                <div className="absolute inset-0 rounded-full border-4 border-blue-600 border-t-transparent animate-spin"></div>
                <Radar className="absolute inset-0 m-auto w-8 h-8 text-blue-600 animate-pulse" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Scanning job boards...</h3>
              <p className="text-sm text-muted-foreground animate-pulse">
                Analyzing 400+ new postings with Gemini AI
              </p>
            </div>
          )}

          {hasSearched && !isSearching && (
            <div className="space-y-4">
              <div className="flex items-center justify-between bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 p-4 rounded-lg border border-green-200 dark:border-green-800/30 mb-6">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="font-medium">Scan complete. Found {MOCK_JOBS.length} high-match opportunities.</span>
                </div>
                <span className="text-sm opacity-80">Updated just now</span>
              </div>

              <AnimatePresence>
                {MOCK_JOBS.map((job, idx) => (
                  <motion.div
                    key={job.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-card border border-border hover:border-blue-500/50 rounded-xl p-5 shadow-sm transition-all group"
                  >
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center overflow-hidden border border-border shrink-0">
                          <img src={job.logo} alt={job.company} className="w-8 h-8 object-contain" onError={(e) => { e.currentTarget.src = 'https://via.placeholder.com/40'; }} />
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg group-hover:text-blue-600 transition-colors">
                            {job.role}
                          </h3>
                          <div className="flex items-center gap-2 text-muted-foreground text-sm mt-1">
                            <Building2 className="w-3.5 h-3.5" />
                            <span>{job.company}</span>
                            <span>•</span>
                            <MapPin className="w-3.5 h-3.5" />
                            <span>{job.location}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col items-end gap-2">
                        <div className="flex items-center gap-1.5 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2.5 py-1 rounded-md border border-blue-200 dark:border-blue-800/30">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span className="font-bold text-sm">{job.matchScore}% Match</span>
                        </div>
                        <span className="text-xs text-muted-foreground">{job.postedAt}</span>
                      </div>
                    </div>

                    <div className="py-3 border-y border-border my-4">
                      <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Why it's a match</h4>
                      <div className="flex flex-wrap gap-2">
                        {job.reasons.map((reason, i) => (
                          <Badge key={i} variant="secondary" className="bg-muted/50 text-foreground font-medium">
                            <CheckCircle2 className="w-3 h-3 mr-1.5 text-green-500" />
                            {reason}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <div className="text-sm font-medium">
                        {job.salary}
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                          <Bookmark className="w-4 h-4" />
                        </Button>
                        <Button className="gap-2">
                          Apply Now
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
