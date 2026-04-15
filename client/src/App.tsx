import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarLayout } from "@/components/layout/SidebarLayout";

import Home from "@/pages/Home";
import Dashboard from "@/pages/Dashboard";
import OpportunityRadar from "@/pages/career-copilot/OpportunityRadar";
import ResumeMatch from "@/pages/career-copilot/ResumeMatch";
import Settings from "@/pages/settings/Settings";
import NotFound from "@/pages/not-found";

// Placeholder components for routing
const HookGenerator = () => <div className="p-8"><h1 className="text-2xl font-bold mb-4">Hook Generator</h1><p className="text-muted-foreground">Generate scroll-stopping hooks for your LinkedIn posts.</p></div>;
const Formatter = () => <div className="p-8"><h1 className="text-2xl font-bold mb-4">Formatter</h1><p className="text-muted-foreground">Clean up your text with perfect spacing and bullet points.</p></div>;
const OutreachGenerator = () => <div className="p-8"><h1 className="text-2xl font-bold mb-4">Outreach Generator</h1><p className="text-muted-foreground">Generate personalized DMs for hiring managers and recruiters.</p></div>;

function Router() {
  return (
    <SidebarLayout>
      <Switch>
        <Route path="/" component={Dashboard} />
        
        {/* Content Studio */}
        <Route path="/studio/rephraser" component={Home} />
        <Route path="/studio/hooks" component={HookGenerator} />
        <Route path="/studio/formatter" component={Formatter} />
        
        {/* Career Copilot */}
        <Route path="/career/radar" component={OpportunityRadar} />
        <Route path="/career/resume" component={ResumeMatch} />
        <Route path="/career/outreach" component={OutreachGenerator} />
        
        <Route path="/settings" component={Settings} />
        
        <Route component={NotFound} />
      </Switch>
    </SidebarLayout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
