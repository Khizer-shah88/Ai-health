"use client";

import { motion } from "framer-motion";
import ChatBox from "@/components/ChatBox";

export default function Home() {
  return (
    <div className="container mx-auto p-4">
      {/* 3D Animated Doctor in Header */}
      <motion.header
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-8"
      >
        <h1 className="text-4xl font-bold mb-4">AI Doctor Assistant</h1>
        <p className="text-lg mb-6">
          Describe your symptoms, and get possible diagnoses, treatments, and severity scores. This is not a substitute for professional medical advice.
        </p>
        <div className="w-full h-64 md:h-96 rounded-3xl bg-gradient-to-br from-blue-200 via-green-100 to-teal-200 dark:from-slate-700 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center text-xl font-semibold text-gray-700 dark:text-gray-200">
          Virtual care, always on.
        </div>
      </motion.header>

      {/* Chat Interface */}
      <ChatBox />
    </div>
  );
}