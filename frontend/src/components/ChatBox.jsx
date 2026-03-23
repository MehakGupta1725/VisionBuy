import { useState } from "react";
import axios from "axios";

export default function ChatBox({ product, prices, recommendation }) {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  // ✅ DEFINE ask FUNCTION (THIS WAS MISSING)
  const ask = async () => {
    if (!question.trim()) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", text: question },
    ]);

    setLoading(true);

    try {
      const res = await axios.post("http://127.0.0.1:8000/chat", {
        product,
        prices,
        recommendation,
        question,
      });

      setMessages((prev) => [
        ...prev,
        { role: "ai", text: res.data.answer },
      ]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: "Something went wrong. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
      setQuestion("");
    }
  };

  return (
    <div>
      <h3 className="text-lg font-semibold mb-3">
        Ask AI Before You Buy
      </h3>

      <div className="space-y-3 max-h-64 overflow-y-auto mb-4">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`p-3 rounded-lg max-w-[80%] ${
              m.role === "user"
                ? "bg-indigo-600 ml-auto text-white"
                : "bg-white/10 text-white"
            }`}
          >
            {m.text}
          </div>
        ))}

        {loading && (
          <div className="text-gray-400 text-sm">
            AI is thinking...
          </div>
        )}
      </div>

      <div className="flex gap-2">
        <input
          className="flex-1 bg-white/10 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none"
          placeholder="Ask a question..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />

        <button
          onClick={ask}
          disabled={loading}
          className="bg-indigo-600 px-4 rounded-lg text-white hover:bg-indigo-700 transition disabled:opacity-50"
        >
          Ask
        </button>
      </div>
    </div>
  );
}