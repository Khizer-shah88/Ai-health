"use client";

import { useState, useEffect, useRef } from "react";
import SymptomInput from "@/features/symptom-chat/SymptomInput";
import SymptomHistory from "@/features/symptom-chat/SymptomHistory";
import TypingIndicator from "./TypingIndicator";

export interface Message {
  text: string;
  isUser: boolean;
  diagnosis?: string;
  treatment?: string;
  severity?: number;
}

export default function ChatBox() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load from localStorage
    const saved = localStorage.getItem("chatHistory");
    if (saved) setMessages(JSON.parse(saved));
  }, []);

  useEffect(() => {
    // Save to localStorage
    localStorage.setItem("chatHistory", JSON.stringify(messages));
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (input: string) => {
    if (!input.trim()) return;

    setMessages((prev) => [...prev, { text: input, isUser: true }]);
    setIsTyping(true);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { text: data.message, isUser: false, ...data }]);
    } catch (error) {
      setMessages((prev) => [...prev, { text: "Error: Could not get response", isUser: false }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="border rounded-lg p-4 bg-gray-50 dark:bg-gray-800">
      <SymptomHistory messages={messages} />
      {isTyping && <TypingIndicator />}
      <div ref={messagesEndRef} />
      <SymptomInput onSend={handleSend} />
    </div>
  );
}