import { analyzeText } from './sentiment';

export interface Tweet {
  id: string;
  text: string;
  username: string;
  handle: string;
  timestamp: string;
  likes: number;
  retweets: number;
  sentiment: ReturnType<typeof analyzeText>;
}

const MOCK_USERS = [
  { username: "CryptoKing", handle: "@cryptoking" },
  { username: "TechDaily", handle: "@techdaily" },
  { username: "Jane Doe", handle: "@janedoe_dev" },
  { username: "MarketWatch", handle: "@marketwatch" },
  { username: "Alex Smith", handle: "@alexsmith" },
  { username: "Data Science Bot", handle: "@ds_bot" },
];

const RIGGYG_TWEETS = [
  "RiggyG is absolutely crushing it with the new release! 🚀 #RiggyG",
  "I'm not sure about the latest update from RiggyG, seems a bit unstable. 😕",
  "Just saw RiggyG live, incredible performance! best show ever.",
  "Why is everyone talking about RiggyG? It's overhyped garbage.",
  "RiggyG community is the best, so helpful and welcoming.",
  "RiggyG support has been unresponsive for days. Terrible service.",
  "Investing in RiggyG was the best decision I made this year.",
  "Can someone explain how to use the new RiggyG feature?",
  "RiggyG is okay, but I prefer the competitor's interface.",
  "Worst experience with RiggyG. Do not recommend.",
  "Love the new aesthetic of RiggyG! 😍",
  "RiggyG token is mooning! 📈",
];

export async function fetchMockTweets(query: string, count: number = 10): Promise<Tweet[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const tweets: Tweet[] = [];
      const isRiggySearch = query.toLowerCase().includes("riggyg");

      for (let i = 0; i < count; i++) {
        let text = "";
        
        if (isRiggySearch) {
          text = RIGGYG_TWEETS[i % RIGGYG_TWEETS.length];
        } else {
          // Generic generation based on query
          const sentiments = [
            `I really love ${query}! It's amazing.`,
            `${query} is the worst thing ever. Hate it.`,
            `Just checking out ${query} today.`,
            `Anyone have thoughts on ${query}?`,
            `${query} is changing the game for sure.`,
            `Disappointed with the latest news about ${query}.`,
            `Bullish on ${query} 🚀`,
            `${query} is a scam, stay away!`,
            `Neutral opinion on ${query}, need more info.`,
            `Excited for what's next with ${query}!`
          ];
          text = sentiments[i % sentiments.length];
        }

        const user = MOCK_USERS[Math.floor(Math.random() * MOCK_USERS.length)];
        
        tweets.push({
          id: Math.random().toString(36).substr(2, 9),
          text,
          username: user.username,
          handle: user.handle,
          timestamp: new Date(Date.now() - Math.floor(Math.random() * 86400000)).toISOString(),
          likes: Math.floor(Math.random() * 1000),
          retweets: Math.floor(Math.random() * 500),
          sentiment: analyzeText(text)
        });
      }
      
      resolve(tweets);
    }, 1500); // Simulate network delay
  });
}
