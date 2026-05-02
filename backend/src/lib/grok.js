import OpenAI from "openai";

export const grok = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
  defaultHeaders: {
    "HTTP-Referer": "http://localhost:3001", // optional but recommended
    "X-Title": "PathwayAI",                  // your app name
  },
});

export const MODEL = "openai/gpt-4o-mini";

