import { AnalysisResult } from './sentiment';

export interface Tweet {
  id: string;
  text: string;
  username: string;
  handle: string;
  timestamp: string;
  likes: number;
  retweets: number;
  sentiment: AnalysisResult;
}

export async function searchTwitter(
  query: string,
  bearerToken: string,
  maxResults: number = 10
): Promise<Tweet[]> {
  const response = await fetch('/api/twitter/search', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query,
      bearerToken,
      maxResults
    })
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to fetch tweets');
  }

  const result = await response.json();
  return result.data;
}

export async function analyzeTextAPI(text: string): Promise<AnalysisResult> {
  const response = await fetch('/api/sentiment/analyze', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text })
  });

  if (!response.ok) {
    throw new Error('Failed to analyze text');
  }

  const result = await response.json();
  return result.data;
}
