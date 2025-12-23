import { generateAIStream } from "../services/ai.service.js";

export const chatWithAI = async (req, res) => {
  try {
    const { messages } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ message: "Messages array is required" });
    }

    // Streaming headers
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Transfer-Encoding", "chunked");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    const stream = await generateAIStream(messages);

    // Listen for client disconnect
    let clientDisconnected = false;
    res.on("close", () => {
      console.log("Client disconnected, aborting stream...");
      clientDisconnected = true;
    });

    for await (const event of stream) {
      if (clientDisconnected) {
        // Stop streaming if client disconnected
        break;
      }

      if (event.type === "response.output_text.delta") {
        res.write(event.delta);
        res.flush?.(); // flush is optional
      }
    }

    res.end();
  } catch (error) {
    console.error(error);
    res.end();
  }
};
