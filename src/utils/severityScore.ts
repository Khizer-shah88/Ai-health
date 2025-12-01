export function getSeverityColor(score: number): string {
  if (score > 66) {
    return "bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200";
  }
  if (score > 33) {
    return "bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200";
  }
  return "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200";
}