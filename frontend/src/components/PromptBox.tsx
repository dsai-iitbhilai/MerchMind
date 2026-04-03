import { useState } from "react";

type PromptBoxProps = {
  onGenerate: (prompt: string) => void;
};

export default function PromptBox({ onGenerate }: PromptBoxProps) {
  const [prompt, setPrompt] = useState("");

  return (
    <div className="bg-white rounded shadow p-4 flex gap-2">
      <input
        className="flex-1 border rounded px-3 py-2"
        placeholder="Describe your merch design…"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />
      <button
        className="bg-black text-white px-4 rounded"
        onClick={() => {
          if (prompt.trim()) {
            onGenerate(prompt);
            setPrompt("");
          }
        }}
      >
        Generate
      </button>
    </div>
  );
}