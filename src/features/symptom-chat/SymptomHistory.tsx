"use client";

import MessageBubble from "@/components/MessageBubble";
import jsPDF from "jspdf"; // Client-side only
import { Message } from "@/components/ChatBox";

interface Props {
  messages: Message[];
}

export default function SymptomHistory({ messages }: Props) {
  const handleDownloadPDF = () => {
    const doc = new jsPDF();
    let y = 10;
    doc.text("AI Doctor Chat Summary", 10, y);
    y += 10;
    messages.forEach((msg, i) => {
      doc.text(`${msg.isUser ? "User" : "AI"}: ${msg.text}`, 10, y);
      y += 10;
      if (!msg.isUser) {
        if (msg.diagnosis) doc.text(`Diagnosis: ${msg.diagnosis}`, 10, y); y += 10;
        if (msg.treatment) doc.text(`Treatment: ${msg.treatment}`, 10, y); y += 10;
        if (msg.severity) doc.text(`Severity: ${msg.severity}/100`, 10, y); y += 10;
      }
    });
    doc.save("chat-summary.pdf");
  };

  return (
    <div className="h-96 overflow-y-auto mb-4">
      {messages.map((msg, i) => (
        <MessageBubble key={i} {...msg} />
      ))}
      {messages.length > 0 && (
        <button onClick={handleDownloadPDF} className="bg-green-600 text-white p-2 rounded hover:bg-green-700">
          Download PDF Summary
        </button>
      )}
    </div>
  );
}