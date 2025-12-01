"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react"; // Install lucide-react for icons: npm i lucide-react

export default function Navbar() {
  const { theme, setTheme } = useTheme();

  return (
    <nav className="bg-blue-600 dark:bg-blue-900 text-white p-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold">AI Doctor</h1>
      <button
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className="p-2 rounded-full hover:bg-blue-700 dark:hover:bg-blue-800"
      >
        {theme === "dark" ? <Sun size={24} /> : <Moon size={24} />}
      </button>
    </nav>
  );
}