import { motion } from "framer-motion";
import { getSeverityColor } from "@/utils/severityScore";
import Image from "next/image"; // For avatar

interface Props {
  text: string;
  isUser: boolean;
  diagnosis?: string;
  treatment?: string;
  severity?: number;
}

export default function MessageBubble({ text, isUser, diagnosis, treatment, severity }: Props) {
  const severityClasses = severity !== undefined ? getSeverityColor(severity) : "";
  const alignmentClasses = isUser
    ? "ml-auto bg-blue-100 dark:bg-blue-900 text-right"
    : "mr-auto bg-gray-100 dark:bg-gray-700 text-left";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={`mb-4 p-4 rounded-lg max-w-md ${alignmentClasses} ${severityClasses}`}
    >
      {!isUser && (
        <Image src="/ai-avatar.png" alt="AI" width={32} height={32} className="inline-block mr-2 rounded-full" /> // Add avatar in public/
      )}
      <p>{text}</p>
      {diagnosis && <p><strong>Diagnosis:</strong> {diagnosis}</p>}
      {treatment && <p><strong>Treatment:</strong> {treatment}</p>}
      {severity !== undefined && <p><strong>Severity Score:</strong> {severity}/100</p>}
    </motion.div>
  );
}