import { useState } from "react";
import { 
  FileText, 
  UploadCloud, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles,
  ArrowRight,
  TrendingUp
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";

export default function ResumeMatch() {
  const { toast } = useToast();
  const [jobDescription, setJobDescription] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<{
    score: number;
    missingSkills: string[];
    matchingSkills: string[];
    suggestions: string[];
  } | null>(null);

  const handleAnalyze = () => {
    if (!jobDescription.trim()) {
      toast({ title: "Please paste a job description", variant: "destructive" });
      return;
    }

    setIsAnalyzing(true);
    setResults(null);

    // Mock API call
    setTimeout(() => {
      setIsAnalyzing(false);
      setResults({
        score: 78,
        matchingSkills: ["React", "TypeScript", "Tailwind CSS", "Git", "REST APIs"],
        missingSkills: ["GraphQL", "Next.js App Router", "Jest/Testing"],
        suggestions: [
          "Highlight your experience with state management in the summary section.",
          "Add a specific project example that used Server-Side Rendering.",
          "Change 'Frontend Developer' to 'Senior Frontend Engineer' to match JD phrasing."
        ]
      });
      toast({ title: "Analysis Complete!" });
    }, 2500);
  };

  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2 flex items-center gap-3">
          <FileText className="w-8 h-8 text-indigo-600" />
          Resume Match
        </h1>
        <p className="text-muted-foreground text-lg">
          AI-driven resume tailoring. Compare your CV against any job description.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Input Column */}
        <div className="space-y-6">
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-4">1. Your Resume</h2>
            <div className="border-2 border-dashed border-border rounded-xl p-8 flex flex-col items-center justify-center text-center bg-muted/20 hover:bg-muted/40 transition-colors cursor-pointer group">
              <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <UploadCloud className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <h3 className="font-medium mb-1">Upload Resume (PDF/DOCX)</h3>
              <p className="text-sm text-muted-foreground">or drag and drop here</p>
              <div className="mt-4 px-3 py-1 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-xs font-semibold rounded-full flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Resume_John_Doe_2024.pdf (Loaded)
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-6 shadow-sm flex flex-col">
            <h2 className="text-lg font-semibold mb-4">2. Target Job Description</h2>
            <Textarea 
              className="flex-1 min-h-[240px] resize-none border-border/50 focus-visible:ring-indigo-500 bg-background/50 p-4"
              placeholder="Paste the full job description here..."
              value={jobDescription}
              onChange={e => setJobDescription(e.target.value)}
            />
            <Button 
              className="w-full mt-4 h-12 gap-2 bg-indigo-600 hover:bg-indigo-700 text-md font-semibold"
              onClick={handleAnalyze}
              disabled={isAnalyzing || !jobDescription.trim()}
            >
              {isAnalyzing ? (
                <>
                  <Sparkles className="w-5 h-5 animate-spin" />
                  Analyzing Match...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Analyze Match
                  <ArrowRight className="w-5 h-5 ml-1" />
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Results Column */}
        <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden flex flex-col relative min-h-[600px]">
          
          {/* Header area matches the card style */}
          <div className="p-6 border-b border-border bg-muted/20">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-indigo-600" />
              Match Report
            </h2>
          </div>

          <div className="p-6 flex-1 flex flex-col relative">
            {!isAnalyzing && !results && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 opacity-60">
                <FileText className="w-16 h-16 text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">No Analysis Yet</h3>
                <p className="text-sm text-muted-foreground max-w-[280px]">
                  Paste a job description and click analyze to see how well your resume matches.
                </p>
              </div>
            )}

            {isAnalyzing && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-card/80 backdrop-blur-sm z-10">
                <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4" />
                <p className="text-indigo-600 font-medium animate-pulse">Running AI Comparison...</p>
              </div>
            )}

            <AnimatePresence>
              {results && !isAnalyzing && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-8 h-full"
                >
                  
                  {/* Score Section */}
                  <div className="flex flex-col items-center justify-center py-6 border-b border-border">
                    <div className="relative w-32 h-32 flex items-center justify-center mb-4">
                      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="10" className="text-muted/30" />
                        <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="10" 
                          strokeDasharray="283" 
                          strokeDashoffset={283 - (283 * results.score) / 100}
                          className="text-indigo-600 transition-all duration-1000 ease-out" 
                        />
                      </svg>
                      <div className="absolute flex flex-col items-center">
                        <span className="text-4xl font-extrabold text-foreground">{results.score}</span>
                        <span className="text-xs font-semibold uppercase text-muted-foreground">Match</span>
                      </div>
                    </div>
                    <p className="text-center font-medium text-foreground">
                      Strong match, but some key skills are missing.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    {/* Matching Skills */}
                    <div className="space-y-3">
                      <h3 className="font-semibold text-sm uppercase tracking-wider text-green-600 dark:text-green-400 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4" /> You Have
                      </h3>
                      <ul className="space-y-2">
                        {results.matchingSkills.map((skill, i) => (
                          <li key={i} className="flex items-center gap-2 text-sm bg-green-50 dark:bg-green-900/10 text-green-800 dark:text-green-300 px-3 py-1.5 rounded-md border border-green-200/50 dark:border-green-800/30">
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Missing Skills */}
                    <div className="space-y-3">
                      <h3 className="font-semibold text-sm uppercase tracking-wider text-red-600 dark:text-red-400 flex items-center gap-2">
                        <AlertCircle className="w-4 h-4" /> Missing
                      </h3>
                      <ul className="space-y-2">
                        {results.missingSkills.map((skill, i) => (
                          <li key={i} className="flex items-center gap-2 text-sm bg-red-50 dark:bg-red-900/10 text-red-800 dark:text-red-300 px-3 py-1.5 rounded-md border border-red-200/50 dark:border-red-800/30">
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Actionable Suggestions */}
                  <div className="space-y-3 pt-6 border-t border-border">
                    <h3 className="font-semibold text-sm uppercase tracking-wider text-foreground flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-indigo-600" /> AI Suggestions to Improve
                    </h3>
                    <ul className="space-y-3">
                      {results.suggestions.map((sugg, i) => (
                        <li key={i} className="flex items-start gap-3 p-3 rounded-lg bg-indigo-50/50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-900/30">
                          <div className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-400 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                            {i + 1}
                          </div>
                          <span className="text-sm text-foreground/90 leading-relaxed">{sugg}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          {results && (
            <div className="p-4 bg-muted/30 border-t border-border flex justify-end">
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium">
                Generate Tailored Cover Letter
              </Button>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
