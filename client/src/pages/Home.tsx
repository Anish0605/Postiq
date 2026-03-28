import { useState, useEffect, useRef } from "react";
import { Copy, Sparkles, CheckCircle2, ArrowRight, History, Trash2, Zap, PenTool, Check, Crown, Diamond } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";

type ToneType = "Professional" | "Casual" | "Concise" | "Expanded" | "Persuasive" | "Friendly";

const TONES: { id: ToneType; icon: React.ReactNode; desc: string }[] = [
  { id: "Professional", icon: <PenTool className="w-3 h-3" />, desc: "Formal and objective" },
  { id: "Casual", icon: <Zap className="w-3 h-3" />, desc: "Relaxed and conversational" },
  { id: "Concise", icon: <Zap className="w-3 h-3" />, desc: "Short and to the point" },
  { id: "Expanded", icon: <PenTool className="w-3 h-3" />, desc: "Detailed and thorough" },
  { id: "Persuasive", icon: <Sparkles className="w-3 h-3" />, desc: "Compelling and convincing" },
  { id: "Friendly", icon: <Zap className="w-3 h-3" />, desc: "Warm and approachable" },
];

const PLACEHOLDERS = [
  "We are writing to inform you that the project has been delayed due to unforeseen circumstances.",
  "I think we should maybe try a different approach to this problem if that's okay.",
  "The new feature is going to be released next week. It has a lot of cool things.",
];

interface RewriteHistory {
  id: string;
  original: string;
  tone: ToneType;
  timestamp: Date;
}

export default function Home() {
  const [input, setInput] = useState("");
  const [tone, setTone] = useState<ToneType>("Professional");
  const [isRewriting, setIsRewriting] = useState(false);
  const [outputs, setOutputs] = useState<string[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [history, setHistory] = useState<RewriteHistory[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const { toast } = useToast();

  const handleRewrite = () => {
    if (!input.trim()) return;
    
    setIsRewriting(true);
    setOutputs([]);
    
    // Add to history
    const newHistoryItem: RewriteHistory = {
      id: Date.now().toString(),
      original: input.trim(),
      tone,
      timestamp: new Date()
    };
    setHistory(prev => [newHistoryItem, ...prev].slice(0, 10)); // Keep last 10
    
    // Simulate API call and generation of 3 variations
    setTimeout(() => {
      const baseText = input.trim();
      let variations: string[] = [];
      
      if (tone === "Professional") {
        variations = [
          `We wish to formally communicate that: ${baseText}. This aligns with our standard procedures.`,
          `Please be advised of the following update: ${baseText}. We appreciate your attention to this matter.`,
          `This correspondence serves to confirm that ${baseText}. Further details will be provided as necessary.`
        ];
      } else if (tone === "Casual") {
        variations = [
          `Hey! Just a heads up: ${baseText}. Let me know if you need anything else!`,
          `So basically, ${baseText}. Catch you later!`,
          `Just dropping a quick note to say ${baseText}. Hope that makes sense.`
        ];
      } else if (tone === "Concise") {
        variations = [
          `${baseText} (Summary).`,
          `Briefly: ${baseText}.`,
          `TL;DR: ${baseText}.`
        ];
      } else if (tone === "Expanded") {
        variations = [
          `To elaborate on the matter at hand in greater detail, the underlying premise is as follows: ${baseText}. Furthermore, it is important to consider all associated variables.`,
          `Let's break this down further. When we look at the situation, ${baseText}. This implies a broader context that we should discuss.`,
          `Providing a comprehensive overview: ${baseText}. Additionally, there are several nuances we must account for moving forward.`
        ];
      } else if (tone === "Persuasive") {
        variations = [
          `You'll definitely want to consider this: ${baseText}. It's a game-changer.`,
          `Here is why this matters to you: ${baseText}. Don't miss out on this opportunity.`,
          `Imagine the impact: ${baseText}. This is the optimal path forward.`
        ];
      } else if (tone === "Friendly") {
        variations = [
          `Hi there! I wanted to share that ${baseText}. Hope you're having a great day!`,
          `Hello! Just reaching out to let you know ${baseText}. Best wishes!`,
          `Good to connect! I'm happy to inform you that ${baseText}. Take care!`
        ];
      }

      setOutputs(variations);
      setIsRewriting(false);
    }, 1500);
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

  const handleUseThis = (text: string) => {
    setInput(text);
    setOutputs([]);
    toast({
      description: "Text moved to input for further refinement.",
    });
  };

  const loadHistoryItem = (item: RewriteHistory) => {
    setInput(item.original);
    setTone(item.tone);
    setOutputs([]);
  };

  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-[#0a0a0a] flex flex-col font-sans selection:bg-primary/10 relative overflow-hidden">
      
      {/* Premium Background Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-primary/5 to-transparent pointer-events-none -z-10 blur-3xl opacity-50" />
      <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] rounded-full bg-primary/10 pointer-events-none -z-10 blur-[120px]" />
      <div className="absolute top-[20%] left-[-5%] w-[30%] h-[30%] rounded-full bg-blue-500/5 pointer-events-none -z-10 blur-[100px]" />

      {/* Header */}
      <header className="border-b border-border/40 bg-background/60 backdrop-blur-xl sticky top-0 z-50">
        <div className="container max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg shadow-primary/20">
              <Diamond className="w-4 h-4 text-primary-foreground fill-primary-foreground/20" />
            </div>
            <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
              Texto
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold border border-primary/20">
              <Crown className="w-3.5 h-3.5" />
              <span>Pro Plan</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-muted border border-border flex items-center justify-center text-sm font-medium">
              U
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-16 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full text-center lg:text-left flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
        <div className="flex flex-col items-center lg:items-start gap-5 flex-1">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-background border shadow-sm text-sm font-medium"
          >
            <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
            Texto AI v2.0
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1]"
          >
            Elevate your <br className="hidden lg:block"/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60">
              writing instantly.
            </span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl"
          >
            Transform rough drafts into polished masterpieces. Choose your desired tone and let Texto generate multiple premium variations in seconds.
          </motion.p>
        </div>
      </section>

      {/* Main App Layout */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 lg:gap-12 relative items-start">
          
          {/* Left Column: Input */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col gap-6 w-full max-w-2xl mx-auto lg:mx-0"
          >
            
            {/* Input Card */}
            <div className="bg-card/80 backdrop-blur-sm rounded-2xl border border-border/60 shadow-sm flex flex-col overflow-hidden transition-all focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary/40 focus-within:shadow-md">
              <div className="px-5 py-4 border-b border-border/40 bg-muted/30 flex justify-between items-center">
                <span className="font-semibold text-sm flex items-center gap-2">
                  <PenTool className="w-4 h-4 text-muted-foreground" />
                  Source Text
                </span>
                <div className="flex items-center gap-3">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-8 text-xs text-muted-foreground hover:text-foreground"
                    onClick={() => {
                      const random = PLACEHOLDERS[Math.floor(Math.random() * PLACEHOLDERS.length)];
                      setInput(random);
                    }}
                  >
                    Try Example
                  </Button>
                  {history.length > 0 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className={`h-8 text-xs ${showHistory ? 'bg-muted text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                      onClick={() => setShowHistory(!showHistory)}
                    >
                      <History className="w-3.5 h-3.5 mr-1.5" />
                      History
                    </Button>
                  )}
                </div>
              </div>
              
              <div className="relative">
                <Textarea 
                  placeholder="Paste your rough draft here..."
                  className="min-h-[220px] resize-none border-0 focus-visible:ring-0 p-5 text-base md:text-[17px] leading-relaxed bg-transparent shadow-none"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  data-testid="input-textarea"
                />
                <div className="absolute bottom-3 right-4 text-xs font-medium text-muted-foreground/50 select-none bg-background/80 px-2 py-0.5 rounded-md backdrop-blur-sm">
                  {input.length} chars
                </div>
              </div>
            </div>

            {/* History Panel (Collapsible) */}
            <AnimatePresence>
              {showHistory && history.length > 0 && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="bg-card/80 backdrop-blur-sm rounded-xl border shadow-sm p-4 mt-2">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-sm font-semibold">Recent Rewrites</h3>
                      <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setHistory([])}>
                        <Trash2 className="w-3.5 h-3.5 text-muted-foreground" />
                      </Button>
                    </div>
                    <ScrollArea className="h-40">
                      <div className="flex flex-col gap-2">
                        {history.map((item) => (
                          <div 
                            key={item.id} 
                            onClick={() => loadHistoryItem(item)}
                            className="p-3 rounded-lg bg-muted/30 hover:bg-muted cursor-pointer transition-colors text-sm group border border-transparent hover:border-border/50"
                          >
                            <div className="flex items-center justify-between mb-1.5">
                              <span className="text-[11px] font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full border border-primary/10">
                                {item.tone}
                              </span>
                              <span className="text-[10px] text-muted-foreground">
                                {item.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                              </span>
                            </div>
                            <p className="text-muted-foreground line-clamp-2 group-hover:text-foreground transition-colors text-[13px] leading-relaxed">
                              {item.original}
                            </p>
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Tone Selection */}
            <div className="space-y-3 bg-card/50 p-5 rounded-2xl border border-border/40">
              <label className="text-sm font-semibold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" />
                Select Output Tone
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {TONES.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTone(t.id)}
                    className={`
                      flex flex-col items-start text-left p-3 rounded-xl border transition-all duration-200 group
                      ${tone === t.id 
                        ? 'border-primary bg-primary/5 shadow-sm ring-1 ring-primary/20' 
                        : 'border-border/50 bg-background hover:border-primary/30 hover:shadow-sm'}
                    `}
                  >
                    <span className={`font-semibold text-sm mb-0.5 transition-colors ${tone === t.id ? 'text-primary' : 'text-foreground group-hover:text-primary/80'}`}>
                      {t.id}
                    </span>
                    <span className="text-[11px] text-muted-foreground line-clamp-1">
                      {t.desc}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Action Button */}
            <div className="sticky bottom-6 z-20 lg:static mt-2">
              <Button 
                onClick={handleRewrite}
                disabled={!input.trim() || isRewriting}
                size="lg"
                className="w-full h-14 rounded-xl shadow-lg shadow-primary/20 transition-all group text-base font-semibold border border-primary/20 relative overflow-hidden"
                data-testid="rewrite-button"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                {isRewriting ? (
                  <span className="flex items-center gap-2 relative z-10">
                    <Sparkles className="w-5 h-5 animate-spin" />
                    Generating Magic...
                  </span>
                ) : (
                  <span className="flex items-center gap-2 relative z-10">
                    Rewrite Content
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                )}
              </Button>
            </div>

          </motion.div>

          {/* Center Indicator (Desktop Only) */}
          <div className="hidden lg:flex flex-col items-center justify-center h-full pt-[200px]">
            <div className={`
              w-12 h-12 rounded-full border-2 bg-background flex items-center justify-center transition-all duration-500 z-10
              ${isRewriting ? 'border-primary shadow-[0_0_30px_rgba(0,0,0,0.15)] shadow-primary/30 scale-110' : 'border-border/50 text-muted-foreground'}
            `}>
              {isRewriting ? (
                <Sparkles className="w-5 h-5 text-primary animate-pulse" />
              ) : (
                <ArrowRight className="w-5 h-5 opacity-50" />
              )}
            </div>
            
            {/* Animated dashed line connecting */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[2px] -z-10 pointer-events-none hidden lg:block opacity-20">
              <div className="w-full h-full border-t-2 border-dashed border-primary" 
                   style={{ backgroundPosition: isRewriting ? "100% 0" : "0 0", backgroundSize: "20px 20px", transition: "background-position 1s linear" }} 
              />
            </div>
          </div>

          {/* Right Column: Outputs */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col w-full max-w-2xl mx-auto lg:mx-0"
          >
            
            <div className="flex items-center justify-between mb-6 h-8 lg:mt-[17px]">
              <h2 className="text-xl font-semibold tracking-tight">Refined Results</h2>
              {outputs.length > 0 && (
                <span className="text-xs font-semibold text-primary bg-primary/10 border border-primary/20 px-2.5 py-1 rounded-full flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3" />
                  {outputs.length} Variations
                </span>
              )}
            </div>

            <div className="flex flex-col gap-5">
              
              {/* Empty State */}
              {!isRewriting && outputs.length === 0 && (
                <div className="h-[460px] border-2 border-dashed border-border/60 rounded-2xl flex flex-col items-center justify-center text-center p-8 bg-card/30 backdrop-blur-sm relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="w-20 h-20 bg-muted/50 rounded-2xl flex items-center justify-center mb-6 rotate-3 group-hover:rotate-6 group-hover:scale-110 transition-transform duration-500 shadow-inner">
                    <Sparkles className="w-10 h-10 text-muted-foreground/40" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">Awaiting your draft</h3>
                  <p className="text-sm text-muted-foreground max-w-[280px] leading-relaxed">
                    Enter your text, choose a tone, and hit rewrite to see Texto generate multiple premium variations.
                  </p>
                </div>
              )}

              {/* Loading State */}
              {isRewriting && (
                <div className="space-y-5">
                  {[1, 2, 3].map((i) => (
                    <motion.div
                      key={`skeleton-${i}`}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.15 }}
                      className="bg-card/80 backdrop-blur-sm rounded-2xl border border-border/50 shadow-sm p-6 overflow-hidden relative"
                    >
                      <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-primary/5 to-transparent" />
                      <div className="h-4 bg-muted/60 rounded-md w-3/4 mb-4"></div>
                      <div className="h-4 bg-muted/60 rounded-md w-full mb-4"></div>
                      <div className="h-4 bg-muted/60 rounded-md w-5/6 mb-8"></div>
                      <div className="flex justify-end gap-3 pt-4 border-t border-border/40">
                        <div className="h-9 bg-muted/50 rounded-lg w-20"></div>
                        <div className="h-9 bg-muted/50 rounded-lg w-24"></div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {/* Results */}
              <AnimatePresence>
                {!isRewriting && outputs.map((output, idx) => (
                  <motion.div
                    key={`output-${idx}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1, ease: "easeOut" }}
                    className="bg-card rounded-2xl border border-border/60 shadow-sm p-6 flex flex-col gap-4 group hover:border-primary/30 hover:shadow-md transition-all relative overflow-hidden"
                  >
                    {/* Badge for first item */}
                    {idx === 0 && (
                      <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-[10px] font-bold px-3 py-1 rounded-bl-lg shadow-sm">
                        TOP PICK
                      </div>
                    )}

                    <div className="flex-1 text-base leading-relaxed text-foreground whitespace-pre-wrap mt-2">
                      {output}
                    </div>
                    
                    <div className="flex items-center justify-end gap-3 pt-4 border-t border-border/40 mt-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                      <Button
                        variant="ghost"
                        size="sm"
                        className={`h-9 gap-2 transition-all font-medium ${copiedIndex === idx ? 'bg-green-500/10 text-green-600 hover:text-green-700 hover:bg-green-500/20' : 'hover:bg-muted'}`}
                        onClick={() => handleCopy(output, idx)}
                      >
                        {copiedIndex === idx ? (
                          <>
                            <Check className="w-4 h-4" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            Copy
                          </>
                        )}
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        className="h-9 gap-2 shadow-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors"
                        onClick={() => handleUseThis(output)}
                      >
                        Refine this
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

            </div>
          </div>
        </div>
      </main>
      
      <style>{`
        @keyframes shimmer {
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    </div>
  );
}