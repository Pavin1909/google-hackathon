
import React, { useState } from "react";
import { useGemini } from "../hooks/useGemini";

const Chatbot: React.FC = () => {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<{ role: "user" | "ai"; text: string }[]>([]);
  const { response, loading, error, askGemini } = useGemini();

  const handleSend = async () => {
    if (!input.trim()) return;
    setMessages((msgs) => [...msgs, { role: "user", text: input }]);
    await askGemini(input);
    setInput("");
  };

  React.useEffect(() => {
    if (response) {
      setMessages((msgs) => [...msgs, { role: "ai", text: response }]);
    }
    // eslint-disable-next-line
  }, [response]);

  return (
    <div className="bg-white rounded shadow p-4 w-full max-w-md mx-auto my-8 flex flex-col h-96">
      <h2 className="text-lg font-bold mb-2">AI Study Chatbot</h2>
      <div className="flex-1 overflow-y-auto bg-gray-50 rounded p-2 mb-2 text-sm text-gray-700">
        {messages.length === 0 && (
          <div className="text-gray-400 text-center my-8">Start chatting with your AI study assistant...</div>
        )}
        {messages.map((msg, idx) => (
          <div key={idx} className={msg.role === "user" ? "text-right mb-2" : "text-left mb-2"}>
            <span className={msg.role === "user" ? "bg-blue-100 text-blue-800 px-2 py-1 rounded inline-block" : "bg-gray-200 text-gray-800 px-2 py-1 rounded inline-block"}>
              {msg.text}
            </span>
          </div>
        ))}
        {loading && <div className="text-gray-400 text-center">AI is typing...</div>}
        {error && <div className="text-red-500 text-center">{error}</div>}
      </div>
      <div className="flex gap-2">
        <input
          className="flex-1 border rounded px-3 py-2 focus:outline-none focus:ring"
          placeholder="Type your question..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") handleSend(); }}
          disabled={loading}
        />
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          onClick={handleSend}
          disabled={loading}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default Chatbot;
