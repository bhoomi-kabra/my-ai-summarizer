import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("GEMINI_API_KEY is missing from your .env file");
}

const genAI = new GoogleGenerativeAI(apiKey);

// 'gemini-pro' is the most stable and compatible model name
export const model = genAI.getGenerativeModel({ model: "gemini-pro" });