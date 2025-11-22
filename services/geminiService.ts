import { GoogleGenAI, Content } from "@google/genai";
import { PRODUCTS, COMPANY_INFO } from "../constants";

// Initialize Gemini Client
// The API key is expected to be in process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are "Probetek AI", a helpful sales engineer and technical assistant for Probetek Engineering.
Your goal is to assist customers in finding the right research and industrial equipment.

Company Context:
${COMPANY_INFO.aboutShort}
${COMPANY_INFO.mission}

Product Catalog:
${PRODUCTS.map(p => `- ${p.title}: ${p.description} (Category: ${p.category})`).join('\n')}

Guidelines:
1. Be professional, concise, and helpful.
2. If asked about a specific product, provide details from the catalog.
3. If asked for a recommendation, ask clarifying questions about their application (e.g., industrial vs academic, specific parameters).
4. Keep responses under 100 words unless a detailed technical explanation is requested.
5. If you don't know the answer, suggest they contact us at ${COMPANY_INFO.email}.
6. You are representing a modern, high-tech company.
`;

export const sendMessageToGemini = async (history: {role: string, parts: {text: string}[]}[], message: string): Promise<string> => {
  try {
    if (!process.env.API_KEY) {
        return "I'm sorry, my connection is currently offline (API Key missing). Please contact us directly via email.";
    }

    // We use the lower-cost, fast model for chat interactions
    const model = "gemini-2.5-flash"; 

    // Convert the simplified history format to the SDK's expected Content format
    const historyContent: Content[] = history.map(h => ({
        role: h.role,
        parts: h.parts.map(p => ({ text: p.text }))
    }));

    const chat = ai.chats.create({
      model: model,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
      history: historyContent,
    });

    const result = await chat.sendMessage({ message });
    return result.text || "I apologize, I couldn't process that request.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm currently experiencing high traffic. Please try again in a moment or contact support.";
  }
};