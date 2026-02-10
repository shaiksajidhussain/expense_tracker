
import { GoogleGenAI, Type } from "@google/genai";
import { Transaction, Asset, AIInsight } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateFinancialInsights(
  transactions: Transaction[],
  assets: Asset[]
): Promise<AIInsight[]> {
  const prompt = `
    Analyze the following Indian user financial data and provide 3-4 actionable insights.
    Transactions: ${JSON.stringify(transactions.slice(0, 10))}
    Assets: ${JSON.stringify(assets)}
    
    The user is in India. Consider local context (tax season, inflation, UPI spending habits).
    Identify:
    1. Potential savings (e.g., high dining out, unused subscriptions).
    2. Portfolio rebalancing suggestions.
    3. Emergency fund status.
    4. Tax-saving opportunities (80C, etc.).
    
    Return the response in a structured JSON format.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              impact: { type: Type.STRING, description: "High, Medium, or Low" },
              actionLabel: { type: Type.STRING },
              category: { type: Type.STRING, description: "Saving, Investment, or Alert" },
            },
            required: ["title", "description", "impact", "actionLabel", "category"]
          }
        }
      }
    });

    const result = JSON.parse(response.text || "[]");
    return result;
  } catch (error) {
    console.error("Gemini Error:", error);
    return [
      {
        title: "Manual Review Required",
        description: "We couldn't generate AI insights right now. Please check your spending patterns manually.",
        impact: "Medium",
        actionLabel: "View Trends",
        category: "Alert"
      }
    ];
  }
}
