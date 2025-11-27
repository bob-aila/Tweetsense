interface TwitterTweet {
  id: string;
  text: string;
  author_id?: string;
  created_at?: string;
  public_metrics?: {
    like_count: number;
    retweet_count: number;
    reply_count: number;
  };
}

interface TwitterUser {
  id: string;
  name: string;
  username: string;
}

interface TwitterResponse {
  data?: TwitterTweet[];
  includes?: {
    users?: TwitterUser[];
  };
  meta?: {
    result_count: number;
  };
}

export interface ProcessedTweet {
  id: string;
  text: string;
  username: string;
  handle: string;
  timestamp: string;
  likes: number;
  retweets: number;
}

export async function fetchTweetsFromTwitter(
  searchQuery: string,
  bearerToken: string,
  maxResults: number = 10
): Promise<ProcessedTweet[]> {
  // Twitter API v2 endpoint for recent search
  const url = new URL('https://api.twitter.com/2/tweets/search/recent');
  
  // Add query parameters
  url.searchParams.append('query', searchQuery);
  url.searchParams.append('max_results', Math.min(maxResults, 100).toString());
  url.searchParams.append('tweet.fields', 'created_at,public_metrics,author_id');
  url.searchParams.append('expansions', 'author_id');
  url.searchParams.append('user.fields', 'name,username');

  try {
    const response = await fetch(url.toString(), {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${bearerToken}`,
        'User-Agent': 'v2RecentSearchJS'
      }
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Twitter API Error (${response.status}): ${errorText}`);
    }

    const data: TwitterResponse = await response.json();

    if (!data.data || data.data.length === 0) {
      return [];
    }

    // Create a map of users for easy lookup
    const userMap = new Map<string, TwitterUser>();
    if (data.includes?.users) {
      data.includes.users.forEach(user => {
        userMap.set(user.id, user);
      });
    }

    // Process tweets
    const processedTweets: ProcessedTweet[] = data.data.map(tweet => {
      const user = tweet.author_id ? userMap.get(tweet.author_id) : undefined;
      
      return {
        id: tweet.id,
        text: tweet.text,
        username: user?.name || 'Unknown User',
        handle: user?.username ? `@${user.username}` : '@unknown',
        timestamp: tweet.created_at || new Date().toISOString(),
        likes: tweet.public_metrics?.like_count || 0,
        retweets: tweet.public_metrics?.retweet_count || 0
      };
    });

    return processedTweets;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Failed to fetch tweets: ${error.message}`);
    }
    throw new Error('Failed to fetch tweets: Unknown error');
  }
}
