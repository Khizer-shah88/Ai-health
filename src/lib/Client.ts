import { HfInference } from "@huggingface/inference";
import { formatResponse } from "@/utils/formatResponse";

const hf = new HfInference(process.env.HF_TOKEN);

export async function getAIResponse(input: string) {
  const prompt = `
You are an AI doctor assistant. Analyze the user's symptoms: "${input}".
Respond ONLY with valid JSON in this exact format:
{
  "diagnosis": "Possible diagnosis",
  "treatment": "Suggested treatments",
  "severity": number between 0 and 100 (0=mild, 100=severe),
  "message": "Friendly formatted response with diagnosis, treatment, severity, and tips"
}
Do not include any other text.
`;

  try {
    const response = await hf.textGeneration({
      model: "ruslanmv/Medical-Llama3-8B",
      inputs: prompt,
      parameters: { max_new_tokens: 300, temperature: 0.7 },
    });

    const generatedText = response.generated_text.trim();
    // Parse JSON from response
    const jsonMatch = generatedText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return formatResponse(parsed);
    }
    // Fallback if not JSON
    return { message: generatedText, diagnosis: "", treatment: "", severity: 50 };
  } catch (error) {
    console.error("AI Error:", error);
    throw error;
  }
}

// Optional: For local Ollama swap
// export async function getAIResponse(input: string) {
//   const res = await fetch("http://localhost:11434/api/generate", {
//     method: "POST",
//     body: JSON.stringify({ model: "llama3.1", prompt: prompt }),
//   });
//   const data = await res.json();
//   // Parse data.response
// }