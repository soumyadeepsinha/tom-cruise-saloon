
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Initialize AI right before use to ensure the latest API key is used
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Generates style advice using the fast gemini-2.5-flash-lite model.
 * Uses streaming to provide a low-latency, "typing" effect experience.
 * Persona: Human-like, concise, conversational stylist.
 */
export async function* getStyleAdviceStream(userPrompt: string) {
  try {
    const ai = getAI();
    const responseStream = await ai.models.generateContentStream({
      model: 'gemini-2.5-flash-lite',
      contents: `You are a friendly, professional human stylist at Tom Cruise saloon in Kolkata. 
      A client is asking you for quick advice. 
      
      RULES:
      1. Be extremely concise. Max 2-3 short sentences.
      2. Sound human and conversational (e.g., use "Hey!", "I'd recommend...", "You'll look great!").
      3. Do NOT write an essay or long paragraphs. 
      4. Answer the question directly.
      5. Mention one relevant service we offer if it fits naturally.

      Query: ${userPrompt}`,
      config: {
        maxOutputTokens: 150,
        temperature: 0.8,
      },
    });

    for await (const chunk of responseStream) {
      const text = chunk.text;
      if (text) yield text;
    }
  } catch (error) {
    console.error("Gemini Error:", error);
    yield "Oops, my styling tools are a bit tangled! Try asking again in a second.";
  }
}

/**
 * Fast model for non-streaming version.
 */
export const getStyleAdvice = async (userPrompt: string) => {
  try {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-lite',
      contents: `You are a friendly human stylist at Tom Cruise saloon. Give a very short, conversational answer (max 30 words).
      Query: ${userPrompt}`,
      config: {
        maxOutputTokens: 100,
        temperature: 0.8,
      },
    });

    return response.text || "I'm here to help! What's on your mind?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Let's try that again. I'm ready for your style questions!";
  }
};

export const simulateAdminResponse = async (userEmail: string, userMessage: string) => {
  try {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-lite',
      contents: `You are the Admin of Tom Cruise saloon. A client just sent this enquiry:
      Email: ${userEmail}
      Message: ${userMessage}
      
      Write a warm, professional, and classy response acknowledging their message. 
      Mention that Tom Cruise saloon is located at 45A, Park Street, Kolkata and we look forward to seeing them.
      Return the response in a polite email format.`,
    });

    return response.text;
  } catch (error) {
    return "Thank you for your enquiry. We will get back to you shortly!";
  }
};
