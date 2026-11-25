import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
if (!apiKey) {
  console.error("GEMINI_API_KEY is missing in server/.env");
  process.exit(1);
}

const ai = new GoogleGenAI({ apiKey });

const pager = await ai.models.list();
console.log("\nAvailable Gemini Models:\n");
for await (const model of pager) {
  console.log(" ->", model.name);
}
