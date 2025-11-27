import Layout from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { searchTwitter, Tweet } from "@/lib/api";
import { Search, Twitter, Loader2, Lock, RefreshCw, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function LiveFeed() {
  const [query, setQuery] = useState("RiggyG lang:en -is:retweet");
  const [token, setToken] = useState("");
  const [tweets, setTweets] = useState<Tweet[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async () => {
    if (!query || !token) {
      setError("Please provide both a search query and bearer token");
      return;
    }
    
    setLoading(true);
    setError(null);
    
    try {
      const results = await searchTwitter(query, token, 10);
      setTweets(results);
      
      if (results.length === 0) {
        setError("No tweets found matching your query");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch tweets');
      setTweets([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="h-[calc(100vh-100px)] flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h2 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <Twitter className="h-8 w-8 text-[#1DA1F2]" />
            Live Monitor
          </h2>
          <p className="text-muted-foreground">Real-time stream processing using Twitter V2 API.</p>
        </div>

        <Card className="bg-card/50 backdrop-blur border-primary/20">
          <CardHeader className="pb-4">
            <CardTitle className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Stream Configuration</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-xs font-medium">Search Query</label>
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input 
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="pl-9 font-mono text-sm bg-background/50"
                    placeholder="e.g. bitcoin lang:en"
                    data-testid="input-search-query"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium flex items-center gap-2">
                  Bearer Token 
                  <Lock className="h-3 w-3 text-muted-foreground" />
                </label>
                <Input 
                  type="password"
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  className="font-mono text-sm bg-background/50"
                  placeholder="Enter your Twitter API Bearer Token..."
                  data-testid="input-bearer-token"
                />
              </div>
            </div>
            
            {error && (
              <Alert variant="destructive" className="animate-in fade-in slide-in-from-top-2">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription data-testid="error-message">{error}</AlertDescription>
              </Alert>
            )}
            
            <div className="flex justify-end">
              <Button 
                onClick={handleSearch} 
                disabled={loading || !query || !token}
                className="w-full md:w-auto bg-[#1DA1F2] hover:bg-[#1DA1F2]/90 text-white"
                data-testid="button-fetch-tweets"
              >
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />}
                {loading ? "Fetching Stream..." : "Fetch Tweets (Max 10)"}
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="flex-1 min-h-0 grid gap-6 md:grid-cols-3">
          {/* Feed Column */}
          <Card className="md:col-span-2 flex flex-col bg-card/30 border-0 h-full">
            <CardHeader className="px-0 pt-0">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-lg">Live Feed</h3>
                <Badge variant="outline" className="font-mono text-xs" data-testid="badge-tweet-count">
                  {tweets.length} items
                </Badge>
              </div>
            </CardHeader>
            <ScrollArea className="flex-1 -mr-4 pr-4">
              <div className="space-y-4 pb-4">
                {tweets.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-64 text-muted-foreground border-2 border-dashed border-border rounded-lg bg-card/20">
                    <Twitter className="h-12 w-12 mb-4 opacity-20" />
                    <p>No tweets fetched yet.</p>
                    <p className="text-xs mt-1">Enter a query and click Fetch to start.</p>
                  </div>
                ) : (
                  tweets.map((tweet) => (
                    <div 
                      key={tweet.id} 
                      className="p-4 rounded-lg bg-card border border-border hover:border-primary/30 transition-all duration-200 animate-in fade-in slide-in-from-bottom-2"
                      data-testid={`tweet-${tweet.id}`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center font-bold text-xs border border-white/10">
                          {tweet.username.substring(0, 2).toUpperCase()}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <div>
                              <span className="font-bold text-sm text-foreground mr-2" data-testid={`username-${tweet.id}`}>
                                {tweet.username}
                              </span>
                              <span className="text-xs text-muted-foreground">{tweet.handle}</span>
                            </div>
                            <span className="text-xs text-muted-foreground">{new Date(tweet.timestamp).toLocaleDateString()}</span>
                          </div>
                          <p className="text-sm leading-relaxed text-gray-300" data-testid={`text-${tweet.id}`}>
                            {tweet.text}
                          </p>
                          <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                            <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full bg-opacity-10 border border-opacity-20 ${
                              tweet.sentiment.label === 'positive' ? 'bg-green-500 text-green-400 border-green-500' :
                              tweet.sentiment.label === 'negative' ? 'bg-red-500 text-red-400 border-red-500' :
                              'bg-gray-500 text-gray-400 border-gray-500'
                            }`} data-testid={`sentiment-${tweet.id}`}>
                              <span className="uppercase font-bold text-[10px]">{tweet.sentiment.label}</span>
                              <span className="font-mono ml-1">{tweet.sentiment.score > 0 ? '+' : ''}{tweet.sentiment.score}</span>
                            </div>
                            <span>♥ {tweet.likes}</span>
                            <span>↻ {tweet.retweets}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </ScrollArea>
          </Card>

          {/* Real-time Stats Column */}
          <div className="space-y-6">
             <Card className="bg-card/50 backdrop-blur h-full">
                <CardHeader>
                  <CardTitle className="text-sm">Session Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                   <div className="space-y-2">
                     <div className="flex justify-between text-sm">
                       <span className="text-muted-foreground">Positive</span>
                       <span className="text-green-400 font-mono" data-testid="stat-positive">
                         {tweets.filter(t => t.sentiment.label === 'positive').length}
                       </span>
                     </div>
                     <div className="h-2 bg-secondary rounded-full overflow-hidden">
                       <div 
                         className="h-full bg-green-500 transition-all duration-500"
                         style={{ width: `${(tweets.filter(t => t.sentiment.label === 'positive').length / Math.max(tweets.length, 1)) * 100}%` }}
                       />
                     </div>
                   </div>

                   <div className="space-y-2">
                     <div className="flex justify-between text-sm">
                       <span className="text-muted-foreground">Negative</span>
                       <span className="text-red-400 font-mono" data-testid="stat-negative">
                         {tweets.filter(t => t.sentiment.label === 'negative').length}
                       </span>
                     </div>
                     <div className="h-2 bg-secondary rounded-full overflow-hidden">
                       <div 
                         className="h-full bg-red-500 transition-all duration-500"
                         style={{ width: `${(tweets.filter(t => t.sentiment.label === 'negative').length / Math.max(tweets.length, 1)) * 100}%` }}
                       />
                     </div>
                   </div>

                   <div className="space-y-2">
                     <div className="flex justify-between text-sm">
                       <span className="text-muted-foreground">Neutral</span>
                       <span className="text-gray-400 font-mono" data-testid="stat-neutral">
                         {tweets.filter(t => t.sentiment.label === 'neutral').length}
                       </span>
                     </div>
                     <div className="h-2 bg-secondary rounded-full overflow-hidden">
                       <div 
                         className="h-full bg-gray-500 transition-all duration-500"
                         style={{ width: `${(tweets.filter(t => t.sentiment.label === 'neutral').length / Math.max(tweets.length, 1)) * 100}%` }}
                       />
                     </div>
                   </div>
                </CardContent>
             </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
