
import React, { useState } from "react";
import { useGemini } from "../hooks/useGemini";

const NotesSummarizer: React.FC = () => {
  const [fileName, setFileName] = useState("");
  const { response, loading, error, askGemini } = useGemini();

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = async (event) => {
      const text = event.target?.result as string;
      await askGemini(`Summarize these notes for study: ${text}`);
    };
    reader.readAsText(file);
  };

  return (
    <div className="bg-white rounded shadow p-4 w-full max-w-md mx-auto my-8">
      <h2 className="text-lg font-bold mb-2">Notes Summarizer</h2>
      <input type="file" className="mb-2" accept=".txt,.md,.pdf" onChange={handleFile} />
      {fileName && <div className="text-xs text-gray-500 mb-1">File: {fileName}</div>}
      <div className="h-24 bg-gray-100 rounded flex items-center justify-center text-gray-700 mb-2">
        {loading && <span className="text-gray-400">Summarizing...</span>}
        {error && <span className="text-red-500">{error}</span>}
        {!loading && !error && response && <span>{response}</span>}
        {!loading && !error && !response && <span className="text-gray-400">[Summary]</span>}
      </div>
      <div className="text-gray-500">Upload notes to get AI-generated summaries and flashcards.</div>
    </div>
  );
};

export default NotesSummarizer;
