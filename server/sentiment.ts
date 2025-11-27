import Sentiment from 'sentiment';

const sentiment = new Sentiment();

export interface SentimentResult {
  score: number;
  comparative: number;
  tokens: string[];
  words: string[];
  positive: string[];
  negative: string[];
  label: 'positive' | 'negative' | 'neutral';
}

export function analyzeSentiment(text: string): SentimentResult {
  const result = sentiment.analyze(text);
  
  let label: 'positive' | 'negative' | 'neutral' = 'neutral';
  if (result.score > 0) label = 'positive';
  if (result.score < 0) label = 'negative';

  return {
    ...result,
    label
  };
}
