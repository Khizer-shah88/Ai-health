export function formatResponse(aiData: any) {
    // Ensure structured output
    return {
      diagnosis: aiData.diagnosis || "Unknown",
      treatment: aiData.treatment || "Consult a doctor",
      severity: aiData.severity || 50,
      message: aiData.message || "Response formatted here.",
    };
  }