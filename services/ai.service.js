import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const generateAIStream = async (messages) => {
  const stream = await client.responses.stream({
    model: "gpt-4o-mini",

    input: [
      {
        role: "user",
        content: [
          {
            type: "input_text",
            text: messages
              .map(m => `${m.role}: ${m.content}`)
              .join("\n"),
          },
        ],
      },
    ],
  });

  return stream;
};
