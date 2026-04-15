import { useState, useEffect } from "react";
import { Copy, Sparkles, Check, ArrowRight, Linkedin, Crown, Target, Briefcase, UserCircle, GraduationCap, X, ExternalLink, Zap, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";

type IntentType = "Founder" | "Job Seeker" | "Marketer" | "Student";
type OutputStyle = "Most Engaging" | "Most Professional" | "Most Concise";

const INTENTS: { id: IntentType; icon: React.ReactNode; label: string }[] = [
  { id: "Founder", icon: <Target className="w-4 h-4" />, label: "Founder" },
  { id: "Job Seeker", icon: <Briefcase className="w-4 h-4" />, label: "Job Seeker" },
  { id: "Marketer", icon: <UserCircle className="w-4 h-4" />, label: "Marketer" },
  { id: "Student", icon: <GraduationCap className="w-4 h-4" />, label: "Student" },
];

const LINKEDIN_TEMPLATES = [
  "I'm excited to share that I just launched my new startup. It's been a long journey but we finally did it. Check out our website.",
  "Unfortunately I was laid off today along with many others. I'm looking for a new role in product marketing. Let me know if you hear of anything.",
  "I just finished a really great book on leadership. It taught me a lot about managing teams. I highly recommend it.",
];

interface OutputVariation {
  style: OutputStyle;
  text: string;
}

const LOADING_STEPS = [
  "Analyzing content structure...",
  "Enhancing professional tone...",
  "Optimizing for LinkedIn algorithm...",
  "Finalizing viral hooks..."
];

export default function Home() {
  const [input, setInput] = useState("");
  const [intent, setIntent] = useState<IntentType>("Founder");
  const [isRewriting, setIsRewriting] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [outputs, setOutputs] = useState<OutputVariation[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  
  // Freemium states
  const [rewritesLeft, setRewritesLeft] = useState(5);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [isPremium, setIsPremium] = useState(false);

  const { toast } = useToast();

  const handleRewrite = () => {
    if (!input.trim()) return;
    
    if (rewritesLeft <= 0 && !isPremium) {
      setShowUpgradeModal(true);
      return;
    }
    
    if (!isPremium) {
      setRewritesLeft(prev => prev - 1);
    }
    
    setIsRewriting(true);
    setOutputs([]);
    setLoadingStep(0);
    
    // Simulate loading steps
    const interval = setInterval(() => {
      setLoadingStep(prev => {
        if (prev >= LOADING_STEPS.length - 1) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 800);
    
    // Simulate API call and generation of 3 variations
    setTimeout(() => {
      const baseText = input.trim();
      
      const variations: OutputVariation[] = [
        {
          style: "Most Engaging",
          text: `🚀 MAJOR UPDATE 🚀\n\n${baseText}\n\nHere are 3 key takeaways from this journey:\n1. Execution > Ideas\n2. Consistency is the secret sauce\n3. Surround yourself with great people\n\nWhat are your thoughts on this? Let's discuss in the comments! 👇\n\n#Growth #Leadership #Innovation`
        },
        {
          style: "Most Professional",
          text: `I am pleased to share an important update with my network.\n\n${baseText}\n\nI want to extend my gratitude to everyone who has supported me along the way. I look forward to connecting with professionals who share a passion for continuous improvement and excellence in our industry.\n\nFeel free to reach out or share your perspectives below.`
        },
        {
          style: "Most Concise",
          text: `Update: ${baseText}\n\nExcited for what's next! Thanks to everyone for the support.\n\n#Career #Update #Networking`
        }
      ];

      setOutputs(variations);
      setIsRewriting(false);
      clearInterval(interval);
    }, 3200);
  };

  const handleCopy = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      toast({
        description: "Copied to clipboard!",
      });
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (err) {
      toast({
        title: "Failed to copy",
        variant: "destructive"
      });
    }
  };

  const handlePostToLinkedIn = () => {
    window.open('https://www.linkedin.com/feed/', '_blank');
    toast({
      description: "Opening LinkedIn. Don't forget to paste your copied text!",
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans selection:bg-blue-500/20">
      
      {/* Premium Banner (if not premium) */}
      {!isPremium && (
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2.5 flex items-center justify-center gap-3 text-sm font-medium sticky top-0 z-10">
          <Crown className="w-4 h-4 text-yellow-300" />
          <span>You have {rewritesLeft} free {rewritesLeft === 1 ? 'rewrite' : 'rewrites'} remaining today.</span>
          <button 
            onClick={() => setShowUpgradeModal(true)}
            className="bg-white/20 hover:bg-white/30 transition-colors px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider"
          >
            Upgrade to Pro
          </button>
        </div>
      )}

      {/* Main App Layout */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-24">
        
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight mb-2 flex items-center gap-3">
            <RefreshCw className="w-8 h-8 text-blue-600" />
            Content Rephraser
          </h1>
          <p className="text-muted-foreground text-lg">
            Turn your rough thoughts into high-performing LinkedIn posts instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Left Column: Input Panel */}
          <div className="flex flex-col gap-6 w-full">
            
            <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden flex flex-col">
              
              {/* Persona Selector */}
              <div className="p-5 border-b border-border bg-muted/30">
                <label className="text-sm font-semibold text-foreground mb-3 block">
                  Who is this for?
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {INTENTS.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setIntent(t.id)}
                      className={`
                        flex items-center justify-center gap-2 py-2 px-3 rounded-lg border transition-all duration-200 text-sm font-medium
                        ${intent === t.id 
                          ? 'border-blue-500 bg-blue-500/10 text-blue-600 dark:text-blue-400 ring-1 ring-blue-500/30' 
                          : 'border-border bg-background hover:bg-muted text-muted-foreground hover:text-foreground'}
                      `}
                    >
                      {t.icon}
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Text Input */}
              <div className="p-5 flex-1 flex flex-col gap-3">
                <div className="flex justify-between items-center mb-1">
                  <label className="text-sm font-semibold text-foreground">
                    Your Draft
                  </label>
                  <div className="flex gap-2">
                    {LINKEDIN_TEMPLATES.map((tmpl, idx) => (
                      <button
                        key={idx}
                        onClick={() => setInput(tmpl)}
                        className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground rounded transition-colors"
                      >
                        Idea {idx + 1}
                      </button>
                    ))}
                  </div>
                </div>
                
                <Textarea 
                  placeholder="Paste your rough notes or draft here..."
                  className="min-h-[220px] resize-none border-border/50 focus-visible:ring-1 focus-visible:ring-blue-500 p-4 text-base leading-relaxed bg-background/50 rounded-xl"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                />
              </div>

              {/* Action Bar */}
              <div className="p-5 pt-0">
                <Button 
                  onClick={handleRewrite}
                  disabled={!input.trim() || isRewriting}
                  size="lg"
                  className="w-full h-14 rounded-xl shadow-md transition-all group text-base font-bold bg-blue-600 hover:bg-blue-700 text-white"
                >
                  {isRewriting ? (
                    <span className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 animate-spin" />
                      Crafting your post...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Zap className="w-5 h-5 text-yellow-300" />
                      Optimize for LinkedIn
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform ml-1" />
                    </span>
                  )}
                </Button>
              </div>
            </div>

          </div>

          {/* Right Column: Outputs */}
          <div className="flex flex-col w-full relative">
            
            <div className="flex items-center justify-between mb-4 px-2">
              <h2 className="text-lg font-bold tracking-tight text-foreground flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-500" />
                Optimized Results
              </h2>
            </div>

            <div className="flex flex-col gap-6 relative min-h-[400px]">
              
              {/* Empty State */}
              {!isRewriting && outputs.length === 0 && (
                <div className="absolute inset-0 border-2 border-dashed border-border/60 rounded-2xl flex flex-col items-center justify-center text-center p-8 bg-card/20">
                  <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mb-4">
                    <Linkedin className="w-8 h-8 text-blue-500/50" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Awaiting your draft</h3>
                  <p className="text-sm text-muted-foreground max-w-[280px]">
                    Enter your thoughts on the left, and watch them transform into high-converting LinkedIn posts.
                  </p>
                </div>
              )}

              {/* Loading State */}
              {isRewriting && (
                <div className="absolute inset-0 bg-card rounded-2xl border border-border shadow-sm p-8 flex flex-col items-center justify-center">
                  <div className="relative w-20 h-20 mb-8">
                    <div className="absolute inset-0 rounded-full border-4 border-blue-100 dark:border-blue-900/30"></div>
                    <div className="absolute inset-0 rounded-full border-4 border-blue-500 border-t-transparent animate-spin"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-blue-500 animate-pulse" />
                    </div>
                  </div>
                  
                  <div className="space-y-3 w-full max-w-[240px]">
                    {LOADING_STEPS.map((step, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold transition-colors duration-300
                          ${idx < loadingStep ? 'bg-green-500 text-white' : 
                            idx === loadingStep ? 'bg-blue-500 text-white animate-pulse' : 'bg-muted text-muted-foreground'}`}>
                          {idx < loadingStep ? <Check className="w-3 h-3" /> : idx + 1}
                        </div>
                        <span className={`text-sm font-medium transition-colors duration-300
                          ${idx <= loadingStep ? 'text-foreground' : 'text-muted-foreground/50'}`}>
                          {step}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Results */}
              <AnimatePresence>
                {!isRewriting && outputs.map((output, idx) => (
                  <motion.div
                    key={`output-${idx}`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.15, ease: "easeOut" }}
                    className="bg-card rounded-2xl border border-border shadow-md overflow-hidden flex flex-col group hover:shadow-lg transition-shadow"
                  >
                    <div className="bg-muted/40 px-5 py-3 border-b border-border flex items-center justify-between">
                      <span className="font-bold text-sm text-foreground flex items-center gap-2">
                        {idx === 0 && <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />}
                        {output.style}
                      </span>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">
                        Option {idx + 1}
                      </span>
                    </div>
                    
                    <div className="p-5 flex-1 relative">
                      <div className="text-[15px] leading-relaxed text-foreground whitespace-pre-wrap font-sans">
                        {output.text}
                      </div>
                      
                      {/* Watermark */}
                      <div className="mt-6 flex items-center gap-1.5 opacity-40 select-none">
                        <Sparkles className="w-3 h-3 text-blue-500" />
                        <span className="text-[10px] font-semibold tracking-wider text-foreground">Generated by Postiq Pro</span>
                      </div>
                    </div>
                    
                    <div className="px-5 py-4 bg-muted/20 border-t border-border flex items-center justify-between gap-3">
                      <Button
                        variant={copiedIndex === idx ? "secondary" : "outline"}
                        className={`flex-1 h-10 gap-2 font-semibold transition-all ${copiedIndex === idx ? 'bg-green-500/10 text-green-600 hover:bg-green-500/20 border-green-500/20' : 'bg-background hover:bg-muted'}`}
                        onClick={() => handleCopy(output.text, idx)}
                      >
                        {copiedIndex === idx ? (
                          <>
                            <Check className="w-4 h-4" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            Copy Text
                          </>
                        )}
                      </Button>
                      <Button
                        onClick={() => {
                          handleCopy(output.text, idx);
                          handlePostToLinkedIn();
                        }}
                        className="flex-1 h-10 gap-2 font-semibold bg-[#0A66C2] hover:bg-[#004182] text-white border-transparent"
                      >
                        <Linkedin className="w-4 h-4" />
                        Post
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

            </div>
          </div>
        </div>
      </main>

      {/* Upgrade Modal */}
      <AnimatePresence>
        {showUpgradeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
              onClick={() => setShowUpgradeModal(false)}
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-card rounded-3xl border border-border shadow-2xl overflow-hidden z-10"
            >
              <div className="absolute top-4 right-4 z-20">
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={() => setShowUpgradeModal(false)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 text-center relative overflow-hidden">
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-black/10 rounded-full blur-2xl" />
                
                <Crown className="w-16 h-16 text-yellow-300 mx-auto mb-4 drop-shadow-md" />
                <h2 className="text-3xl font-extrabold text-white mb-2">Upgrade to Pro</h2>
                <p className="text-blue-100 font-medium text-lg">
                  Unlock unlimited viral potential.
                </p>
              </div>
              
              <div className="p-8">
                <ul className="space-y-4 mb-8">
                  {[
                    "Unlimited AI rewrites & generations",
                    "Advanced persona customization",
                    "Remove 'Generated by' watermark",
                    "Early access to new tone styles"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 font-bold" />
                      </div>
                      <span className="font-medium text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  onClick={() => {
                    setIsPremium(true);
                    setShowUpgradeModal(false);
                    toast({ description: "Successfully upgraded to Pro! (Mockup)" });
                  }}
                  className="w-full h-14 text-lg font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
                >
                  Start 7-Day Free Trial
                </Button>
                <p className="text-center text-xs text-muted-foreground mt-4 font-medium">
                  Cancel anytime. $9.99/mo after trial.
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Smart Routing Table */}
      <div className="w-full max-w-2xl mx-auto mt-16 mb-10 px-4">
        <h2 className="text-xl font-bold text-foreground mb-1">Smart AI Routing</h2>
        <p className="text-sm text-muted-foreground mb-5">
          Each feature is automatically routed to the best Gemini model for the job.
        </p>
        <div className="rounded-2xl border border-border overflow-hidden shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50 border-b border-border">
                <th className="text-left px-5 py-3 font-semibold text-foreground">Feature</th>
                <th className="text-left px-5 py-3 font-semibold text-foreground">Model</th>
                <th className="text-left px-5 py-3 font-semibold text-foreground">Tier</th>
              </tr>
            </thead>
            <tbody>
              {[
                { feature: "Rephraser",        model: "gemini-3.1-flash-lite-preview", tier: "Flash" },
                { feature: "Hook Generator",   model: "gemini-3.1-flash-lite-preview", tier: "Flash" },
                { feature: "Formatter",        model: "gemini-3.1-flash-lite-preview", tier: "Flash" },
                { feature: "Telegram Alerts",  model: "gemini-3.1-flash-lite-preview", tier: "Flash" },
                { feature: "Resume Match",     model: "gemini-3.1-pro-preview",        tier: "Pro"   },
                { feature: "Job Matching",     model: "gemini-3.1-pro-preview",        tier: "Pro"   },
                { feature: "Career Advice",    model: "gemini-3.1-pro-preview",        tier: "Pro"   },
                { feature: "Resume Suggestions", model: "gemini-3.1-pro-preview",      tier: "Pro"   },
              ].map(({ feature, model, tier }, i, arr) => (
                <tr key={feature} className={`${i !== arr.length - 1 ? "border-b border-border" : ""} hover:bg-muted/30 transition-colors`}>
                  <td className="px-5 py-3.5 font-medium text-foreground">{feature}</td>
                  <td className="px-5 py-3.5 text-muted-foreground font-mono text-xs">{model}</td>
                  <td className="px-5 py-3.5">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold
                      ${tier === "Flash"
                        ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                        : "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400"}`}>
                      {tier}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="px-5 py-3 bg-muted/30 border-t border-border text-xs text-muted-foreground flex items-center gap-2">
            <Zap className="w-3.5 h-3.5 text-yellow-500 shrink-0" />
            Fallback: <span className="font-mono">gemini-3-flash-preview</span> — used automatically if any model is unavailable.
          </div>
        </div>
      </div>

    </div>
  );
}

