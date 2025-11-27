import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { fetchTweetsFromTwitter } from "./twitter";
import { analyzeSentiment } from "./sentiment";
import { z } from "zod";

const TwitterSearchSchema = z.object({
  query: z.string().min(1, "Search query is required"),
  bearerToken: z.string().min(1, "Bearer token is required"),
  maxResults: z.number().min(10).max(100).optional().default(10)
});

const TextAnalysisSchema = z.object({
  text: z.string().min(1, "Text is required")
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Twitter search endpoint
  app.post("/api/twitter/search", async (req, res) => {
    try {
      const validated = TwitterSearchSchema.parse(req.body);
      
      // Fetch tweets from Twitter API
      const tweets = await fetchTweetsFromTwitter(
        validated.query,
        validated.bearerToken,
        validated.maxResults
      );

      // Add sentiment analysis to each tweet
      const tweetsWithSentiment = tweets.map(tweet => ({
        ...tweet,
        sentiment: analyzeSentiment(tweet.text)
      }));

      res.json({
        success: true,
        data: tweetsWithSentiment,
        count: tweetsWithSentiment.length
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          success: false,
          error: "Validation error",
          details: error.errors
        });
      } else if (error instanceof Error) {
        // Check for common Twitter API errors
        if (error.message.includes('401')) {
          res.status(401).json({
            success: false,
            error: "Authentication failed. Please check your Bearer Token."
          });
        } else if (error.message.includes('429')) {
          res.status(429).json({
            success: false,
            error: "Rate limit exceeded. Please try again later."
          });
        } else {
          res.status(500).json({
            success: false,
            error: error.message
          });
        }
      } else {
        res.status(500).json({
          success: false,
          error: "An unknown error occurred"
        });
      }
    }
  });

  // Text sentiment analysis endpoint (for manual analysis)
  app.post("/api/sentiment/analyze", async (req, res) => {
    try {
      const validated = TextAnalysisSchema.parse(req.body);
      const result = analyzeSentiment(validated.text);
      
      res.json({
        success: true,
        data: result
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          success: false,
          error: "Validation error",
          details: error.errors
        });
      } else {
        res.status(500).json({
          success: false,
          error: "Failed to analyze text"
        });
      }
    }
  });

  return httpServer;
}
