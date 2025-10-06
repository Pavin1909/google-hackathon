
import React, { useState } from "react";
import { useGemini } from "../hooks/useGemini";

const Wellness: React.FC = () => {
  const { response, loading, error, askGemini } = useGemini();
  const [hasRequested, setHasRequested] = useState(false);

  const handleGetMotivation = async () => {
    setHasRequested(true);
    await askGemini("Give me a short, positive motivational message for a student who may be feeling tired or burned out. Keep it friendly and encouraging.");
  };

  return (
    <main className="p-4">
      <div className="bg-white rounded shadow p-8 max-w-lg mx-auto">
        <h2 className="text-2xl font-bold mb-4">Wellness Insights</h2>
        <div className="h-24 bg-gray-100 rounded flex items-center justify-center text-gray-700 mb-2">
          {loading && <span className="text-gray-400">Thinking...</span>}
          {error && <span className="text-red-500">{error}</span>}
          {!loading && !error && response && <span>{response}</span>}
          {!loading && !error && !response && !hasRequested && <span className="text-gray-400">[Burnout Detection]</span>}
        </div>
        <button
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 mb-2"
          onClick={handleGetMotivation}
          disabled={loading}
        >
          Get Motivation
        </button>
        <div className="text-gray-500">Motivational and wellness suggestions will appear here.</div>
      </div>
    </main>
  );
};

export default Wellness;
