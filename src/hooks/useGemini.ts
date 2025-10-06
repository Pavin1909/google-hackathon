
import { useState } from "react";

const GEMINI_API_KEY = "AIzaSyBYpXV1hDWgrGpyYDwocQjnX_QK7CTfKng";
const GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=" + GEMINI_API_KEY;

export function useGemini() {
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const askGemini = async (prompt: string) => {
    setLoading(true);
    setError(null);
    setResponse(null);
    try {
      const res = await fetch(GEMINI_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
        }),
      });
      const data = await res.json();
      setResponse(data?.candidates?.[0]?.content?.parts?.[0]?.text || "No response");
    } catch (e: any) {
      setError("Failed to fetch from Gemini API");
    } finally {
      setLoading(false);
    }
  };

  return { response, loading, error, askGemini };
}
