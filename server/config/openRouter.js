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
      stream: false, 
    });

    console.log(completion);

    return completion.choices[0].message.content;
  } catch (error) {
    console.error("NVIDIA API Error:", error);
    throw new Error("NVIDIA API Error: " + error.message);
  }
};
