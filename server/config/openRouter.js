import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const MODELS = ["gemini-3.8-flash", "gemini-3.5-flash-lite", "gemini-2.5-flash"];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const isRetryableOrFallbackError = (error) => {
  const status = error?.status ?? error?.code;
  const msg = (error?.message || "").toLowerCase();
  return (
    status === 404 ||
    status === 429 ||
    status === 503 ||
    msg.includes("404") ||
    msg.includes("429") ||
    msg.includes("503") ||
    msg.includes("unavailable") ||
    msg.includes("resource_exhausted") ||
    msg.includes("high demand") ||
    msg.includes("overloaded") ||
    msg.includes("not found") ||
    msg.includes("no longer available")
  );
};

export const generateResponse = async (prompt) => {
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is missing in server/.env");
  }

  const ai = new GoogleGenAI({ apiKey });
  let lastError = null;

  for (let m = 0; m < MODELS.length; m++) {
    const model = MODELS[m];
    const maxAttempts = m === 0 ? 2 : 1;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        const response = await ai.models.generateContent({
          model,
          contents: prompt,
          config: {
            systemInstruction:
              "You must return ONLY valid raw JSON. No markdown, no explanation, no extra text.",
            responseMimeType: "application/json",
          },
        });

        const text = response.text;
        if (!text) {
          throw new Error(`Empty response received from model ${model}`);
        }

        console.log(`Gemini Response received (${model})`);
        return text;
      } catch (error) {
        lastError = error;

        if (isRetryableOrFallbackError(error)) {
          const isSameModelRetry = attempt < maxAttempts;
          console.warn(
            `Model ${model} temporarily unavailable/unsupported (attempt ${attempt}/${maxAttempts}), ${
              isSameModelRetry ? "retrying shortly..." : "trying next fallback model..."
            }`,
          );
          if (isSameModelRetry) {
            await sleep(2000);
          }
          continue;
        }

        console.error("Gemini API Error:", error);
        throw new Error("Gemini API Error: " + (error?.message || "Unknown error"));
      }
    }
  }

  console.error("Gemini API Error:", lastError);
  const lastStatus = lastError?.status;
  const lastMsg = lastError?.message || "Unknown error";
  if (lastStatus === 503 || lastMsg.includes("503") || lastMsg.toLowerCase().includes("unavailable")) {
    throw new Error("Gemini API is temporarily experiencing high demand. Please try again in a few seconds.");
  }
  throw new Error("Gemini API Error: " + lastMsg);
};
