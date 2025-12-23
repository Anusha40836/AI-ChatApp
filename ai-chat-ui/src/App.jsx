import { useState, useRef } from "react";

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // Store AbortController in a ref so it persists across renders
  const abortControllerRef = useRef(null);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: "user", content: input };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    // Create a new AbortController
    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const res = await fetch("http://localhost:5000/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
        signal: controller.signal, // pass signal to fetch
      });

      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      let assistantMessage = { role: "assistant", content: "" };
      setMessages(prev => [...prev, assistantMessage]);

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        assistantMessage.content += chunk;

        setMessages(prev => {
          const copy = [...prev];
          copy[copy.length - 1] = { ...assistantMessage };
          return copy;
        });
      }
    } catch (err) {
      if (err.name === "AbortError") {
        setMessages(prev => [
          ...prev,
          { role: "assistant", content: "*Response aborted*" }
        ]);
      } else {
        setMessages(prev => [
          ...prev,
          { role: "assistant", content: "Something went wrong" }
        ]);
      }
    } finally {
      setLoading(false);
    }
  };

  const abortMessage = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort(); // cancels fetch
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "40px", maxWidth: "700px", margin: "auto" }}>
      <h2>AI Chat</h2>

      <div style={{ minHeight: "300px" }}>
        {messages.map((msg, idx) => (
          <p key={idx}>
            <strong>{msg.role === "user" ? "You" : "AI"}:</strong> {msg.content}
          </p>
        ))}
      </div>

      <textarea
        rows="3"
        style={{ width: "100%" }}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type your message..."
      />

      <br /><br />

      <button onClick={sendMessage} disabled={loading}>
        {loading ? "Thinking..." : "Send"}
      </button>
      <button onClick={abortMessage} disabled={!loading} style={{ marginLeft: "10px" }}>
        Stop
      </button>
    </div>
  );
}

export default App;
