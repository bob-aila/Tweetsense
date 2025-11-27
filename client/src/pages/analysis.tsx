import Layout from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { analyzeText, AnalysisResult } from "@/lib/sentiment";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Sparkles, AlertCircle, CheckCircle2, MinusCircle } from "lucide-react";

export default function Analysis() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleAnalyze = () => {
    if (!text.trim()) return;
    const analysis = analyzeText(text);
    setResult(analysis);
  };

  // Calculate percentage for visualization (-5 to 5 scale mapped to 0-100)
  const getScorePercentage = (score: number) => {
    const clamped = Math.max(-5, Math.min(5, score));
    return ((clamped + 5) / 10) * 100;
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="text-center space-y-2 mb-8">
          <h2 className="text-3xl font-bold tracking-tight">Manual Analysis</h2>
          <p className="text-muted-foreground">Enter text below to run the sentiment classification model.</p>
        </div>

        <Card className="bg-card/50 backdrop-blur border-primary/20 shadow-lg shadow-primary/5">
          <CardHeader>
            <CardTitle>Input Text</CardTitle>
            <CardDescription>Supports English text analysis using AFINN-165 wordlist.</CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea 
              placeholder="Type something like: 'I absolutely love the new features, but the performance is terrible.'" 
              className="min-h-[150px] text-lg font-mono bg-background/50 resize-none focus-visible:ring-primary"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          </CardContent>
          <CardFooter className="flex justify-end">
            <Button 
              size="lg" 
              onClick={handleAnalyze} 
              disabled={!text.trim()}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Sparkles className="mr-2 h-4 w-4" />
              Analyze Sentiment
            </Button>
          </CardFooter>
        </Card>

        {result && (
          <div className="grid gap-6 md:grid-cols-2 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card className="md:col-span-2 border-t-4" style={{ 
              borderColor: result.label === 'positive' ? 'hsl(var(--chart-3))' : 
                           result.label === 'negative' ? 'hsl(var(--chart-5))' : 
                           'hsl(var(--muted-foreground))' 
            }}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Analysis Result</CardTitle>
                  <Badge variant="outline" className={`text-lg px-4 py-1 capitalize ${
                    result.label === 'positive' ? 'text-green-500 border-green-500/50 bg-green-500/10' : 
                    result.label === 'negative' ? 'text-red-500 border-red-500/50 bg-red-500/10' : 
                    'text-gray-500 border-gray-500/50 bg-gray-500/10'
                  }`}>
                    {result.label}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Sentiment Score</span>
                    <span className="font-mono font-bold">{result.score}</span>
                  </div>
                  <Progress value={getScorePercentage(result.score)} className="h-3" />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Negative (-5)</span>
                    <span>Neutral (0)</span>
                    <span>Positive (+5)</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="bg-red-500/10 rounded-lg p-4 border border-red-500/20">
                    <div className="flex items-center gap-2 mb-2 text-red-400">
                      <MinusCircle className="h-4 w-4" />
                      <span className="font-semibold">Negative Tokens</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {result.negative.length > 0 ? (
                        result.negative.map((word, i) => (
                          <Badge key={i} variant="secondary" className="bg-red-500/20 text-red-300 border-0">
                            {word}
                          </Badge>
                        ))
                      ) : (
                        <span className="text-xs text-muted-foreground italic">None detected</span>
                      )}
                    </div>
                  </div>

                  <div className="bg-green-500/10 rounded-lg p-4 border border-green-500/20">
                    <div className="flex items-center gap-2 mb-2 text-green-400">
                      <CheckCircle2 className="h-4 w-4" />
                      <span className="font-semibold">Positive Tokens</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {result.positive.length > 0 ? (
                        result.positive.map((word, i) => (
                          <Badge key={i} variant="secondary" className="bg-green-500/20 text-green-300 border-0">
                            {word}
                          </Badge>
                        ))
                      ) : (
                        <span className="text-xs text-muted-foreground italic">None detected</span>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </Layout>
  );
}
