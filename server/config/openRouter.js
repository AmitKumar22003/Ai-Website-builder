/* const openRouterUrl = "https://openrouter.ai/api/v1/chat/completions";
const model = "deepseek/deepseek-chat";

export const generateResponse = async (prompt) => {
  const res = await fetch(openRouterUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      model: model,
      messages: [
        {
          role: "system",
          content: "You must return ONLY valid raw JSON.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],

      temperature: 0.2,
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error("OpenRouter err " + err);
  }

  const data = await res.json();
  console.log(data);
  return data.choices[0].message.content;
}; */







/* import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.NVIDIA_API_KEY,
  baseURL: "https://integrate.api.nvidia.com/v1",
});

const model = "deepseek-ai/deepseek-v4-pro";

export const generateResponse = async (prompt) => {
  try {
    const completion = await openai.chat.completions.create({
      model: model,

      messages: [
        {
          role: "system",
          content: "You must return ONLY valid raw JSON.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],

      temperature: 0.2,
      top_p: 0.95,
      max_tokens: 16384,

      // IMPORTANT
      chat_template_kwargs: {
        thinking: false,
      },

      stream: false,
    });

    console.log(completion);

    return completion.choices[0].message.content;
  } catch (error) {
    console.log(error);
    throw new Error(
      error?.response?.data?.message || "NVIDIA API Error"
    );
  }
}; */


import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.NVIDIA_API_KEY,
  baseURL: "https://integrate.api.nvidia.com/v1",
});

const model = "qwen/qwen3-coder-480b-a35b-instruct";

export const generateResponse = async (prompt) => {
  try {
    const completion = await openai.chat.completions.create({
      model: model,

      messages: [
        {
          role: "system",
          content: "You must return ONLY valid raw JSON.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],

      temperature: 0.2,
      top_p: 0.8,
      max_tokens: 4096,
      stream: false, // simple response like old code
    });

    console.log(completion);

    return completion.choices[0].message.content;
  } catch (error) {
    console.error("NVIDIA API Error:", error);
    throw new Error("NVIDIA API Error: " + error.message);
  }
};