import { useState } from "react";
import { Copy, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";

type StyleType = "professional" | "casual" | "concise" | "expanded";

export default function Home() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [isRewriting, setIsRewriting] = useState(false);
  const [style, setStyle] = useState<StyleType>("professional");
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleRewrite = () => {
    if (!input.trim()) return;
    
    setIsRewriting(true);
    
    // Simulate API call for mockup
    setTimeout(() => {
      let result = "";
      const baseText = input.trim();
      
      switch (style) {
        case "professional":
          result = `We would like to formally state the following: ${baseText}. This approach ensures maximum efficiency and aligns with our core objectives moving forward.`;
          break;
        case "casual":
          result = `Hey, so basically: ${baseText}. Just wanted to put that out there so we're all on the same page!`;
          break;
        case "concise":
          result = `${baseText} (Simplified).`;
          break;
        case "expanded":
          result = `To elaborate on the matter at hand in greater detail, the underlying premise is as follows: ${baseText}. Furthermore, it is important to consider all associated variables and external factors that may impact this scenario over time.`;
          break;
      }
      
      setOutput(result);
      setIsRewriting(false);
    }, 1200);
  };

  const handleCopy = async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      toast({
        title: "Copied to clipboard",
        description: "The rewritten text has been copied.",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Please try copying manually.",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <header className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10">
        <div className="container max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-lg tracking-tight">ReWrite</span>
          </div>
          <div className="text-sm text-muted-foreground font-medium">
            Content Improver
          </div>
        </div>
      </header>

      <main className="flex-1 container max-w-5xl mx-auto px-4 py-12 flex flex-col md:flex-row gap-8">
        
        {/* Input Section */}
        <div className="flex-1 flex flex-col gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight mb-1">Original Content</h2>
            <p className="text-sm text-muted-foreground">Paste the text you want to improve.</p>
          </div>
          
          <div className="relative flex-1 min-h-[300px] flex flex-col">
            <Textarea 
              placeholder="Type or paste your text here..."
              className="flex-1 resize-none bg-card shadow-sm border-border/50 text-base p-5 focus-visible:ring-1"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              data-testid="input-textarea"
            />
            <div className="absolute bottom-4 right-4 text-xs text-muted-foreground font-medium bg-background/80 px-2 py-1 rounded backdrop-blur">
              {input.length} characters
            </div>
          </div>
        </div>

        {/* Controls (Desktop: Center column, Mobile: Row) */}
        <div className="flex md:flex-col items-center justify-center gap-4 md:py-16">
          <Select value={style} onValueChange={(v) => setStyle(v as StyleType)}>
            <SelectTrigger className="w-[160px] shadow-sm bg-card border-border/50" data-testid="style-select">
              <SelectValue placeholder="Select style" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="professional">Professional</SelectItem>
              <SelectItem value="casual">Casual</SelectItem>
              <SelectItem value="concise">Concise</SelectItem>
              <SelectItem value="expanded">Expanded</SelectItem>
            </SelectContent>
          </Select>

          <Button 
            onClick={handleRewrite}
            disabled={!input.trim() || isRewriting}
            className="w-[160px] h-12 rounded-xl shadow-sm transition-all active:scale-95 group relative overflow-hidden"
            data-testid="rewrite-button"
          >
            <AnimatePresence mode="wait">
              {isRewriting ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute inset-0 flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 animate-spin" />
                  <span>Rewriting...</span>
                </motion.div>
              ) : (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute inset-0 flex items-center justify-center gap-2"
                >
                  <span>Rewrite</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </motion.div>
              )}
            </AnimatePresence>
          </Button>
        </div>

        {/* Output Section */}
        <div className="flex-1 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight mb-1">Result</h2>
              <p className="text-sm text-muted-foreground">Your polished content ready to use.</p>
            </div>
            
            <Button
              variant="outline"
              size="sm"
              className="h-8 gap-2 border-border/50 bg-card shadow-sm"
              onClick={handleCopy}
              disabled={!output}
              data-testid="copy-button"
            >
              {copied ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-muted-foreground" />
              )}
              {copied ? "Copied" : "Copy"}
            </Button>
          </div>
          
          <div className="relative flex-1 min-h-[300px] flex flex-col">
            <div 
              className={`flex-1 rounded-md border border-border/50 bg-card shadow-sm p-5 overflow-auto text-base whitespace-pre-wrap transition-colors ${
                !output ? 'text-muted-foreground flex items-center justify-center italic' : 'text-foreground'
              }`}
              data-testid="output-area"
            >
              {isRewriting ? (
                <div className="flex flex-col items-center justify-center h-full text-muted-foreground gap-3 animate-pulse">
                  <Sparkles className="w-6 h-6 opacity-50" />
                  <p className="text-sm">Applying {style} style...</p>
                </div>
              ) : output ? (
                output
              ) : (
                "The rewritten text will appear here."
              )}
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}