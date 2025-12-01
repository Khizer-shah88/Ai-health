"use client";

import { useState } from "react";

interface Props {
  onSend: (input: string) => void;
}

export default function SymptomInput({ onSend }: Props) {
  const [input, setInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSend(input);
    setInput("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex mt-4">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Describe your symptoms..."
        className="flex-1 p-2 border rounded-l-lg dark:bg-gray-700 dark:border-gray-600"
      />
      <button type="submit" className="bg-blue-600 text-white p-2 rounded-r-lg hover:bg-blue-700">
        Send
      </button>
    </form>
  );
}