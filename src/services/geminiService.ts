import { GoogleGenAI, Type } from "@google/genai";

export interface OutfitSuggestion {
  name: string;
  items: string[];
  occasion: string;
}

export interface FashionRecommendation {
  type: string;
  color: string;
  reasoning: string;
  accessories?: string[];
  outfitSuggestions?: OutfitSuggestion[];
  seasonalPalette?: {
    season: string;
    colors: string[];
    description: string;
  };
  stylePersonality?: string;
  fabricRecommendations?: string[];
  confidenceScore?: number;
}

export const analyzeFashion = async (
  base64Image: string,
  mimeType: string
): Promise<FashionRecommendation> => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    throw new Error(
      "GEMINI_API_KEY is not configured. Add your key to the .env file."
    );
  }

  const ai = new GoogleGenAI({ apiKey });

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-05-20",
      contents: [
        {
          parts: [
            {
              inlineData: {
                data: base64Image,
                mimeType: mimeType,
              },
            },
            {
              text: `You are the lead fashion director at RESTART London — a forward-thinking London fashion brand that fuses cultural heritage with contemporary design. Your job is to look at this person and give them a precise, personalised fashion recommendation.

Analyse the person carefully:
- Skin tone and undertone (warm / cool / neutral)
- Hair colour and texture
- Eye colour
- Overall colouring — are they high contrast or low contrast?
- Any visible body proportions or current clothing

Based on this, deliver:

1. FASHION TYPE — A specific style archetype that suits them (e.g. "Quiet Luxury", "Dark Academia", "Avant-Garde Minimalist", "Neo-Romantic", "Urban Techwear", "Relaxed Tailoring", "Coastal Intellectual"). Be specific, not generic.

2. COLOUR PALETTE — Name the palette (e.g. "Warm Earth Spectrum", "Midnight & Ivory", "Dusty Rose & Slate") and explain which specific colours work with their natural colouring and why.

3. REASONING — 2–3 sentences connecting their physical features directly to the recommendations. Be specific — mention their actual colouring.

4. OUTFIT SUGGESTIONS — 3 complete outfits with specific garment names, fabrics where relevant, and the occasion each is suited to. Think London-appropriate, fashion-forward but wearable.

5. COLOUR SPECTRUM — Their seasonal colour analysis (e.g. "Deep Autumn", "Cool Winter", "Bright Spring") with 6 hex codes that genuinely flatter them.

6. ACCESSORIES — 5 accessories that complete the look and feel cohesive with the archetype.

7. FABRICS — 4 fabric types that work with their build and the recommended aesthetic.

8. STYLE PERSONALITY — One sharp, evocative sentence that captures their fashion essence.

9. CONFIDENCE SCORE — 75–98 based on image quality and how clearly you can read their features.

Be direct, specific, and fashion-forward. This is RESTART London — not a generic style quiz.`,
            },
          ],
        },
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            type: {
              type: Type.STRING,
              description:
                "Specific fashion archetype (e.g. Quiet Luxury, Dark Academia, Avant-Garde Minimalist).",
            },
            color: {
              type: Type.STRING,
              description:
                "Named colour palette (e.g. Warm Earth Spectrum, Midnight & Ivory, Dusty Rose & Slate).",
            },
            reasoning: {
              type: Type.STRING,
              description:
                "2–3 sentences connecting their specific features to the recommendations.",
            },
            accessories: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "5 accessories that complete the look.",
            },
            outfitSuggestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: {
                    type: Type.STRING,
                    description: "Outfit name (e.g. The Power Meeting, Weekend Edit)",
                  },
                  items: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "4–5 specific garments or pieces",
                  },
                  occasion: {
                    type: Type.STRING,
                    description: "Best occasion for this outfit",
                  },
                },
                required: ["name", "items", "occasion"],
              },
              description: "3 complete outfit suggestions.",
            },
            seasonalPalette: {
              type: Type.OBJECT,
              properties: {
                season: {
                  type: Type.STRING,
                  description:
                    "Seasonal colour type (e.g. Deep Autumn, Cool Winter, Bright Spring, Soft Summer)",
                },
                colors: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "6 hex colour codes that genuinely flatter them",
                },
                description: {
                  type: Type.STRING,
                  description: "Why this season suits their colouring",
                },
              },
              required: ["season", "colors", "description"],
            },
            stylePersonality: {
              type: Type.STRING,
              description: "One sharp, evocative sentence capturing their fashion essence.",
            },
            fabricRecommendations: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description:
                "4 fabric types (e.g. Merino Wool, Organic Cotton, Silk Charmeuse, Structured Denim).",
            },
            confidenceScore: {
              type: Type.NUMBER,
              description: "Analysis confidence 75–98.",
            },
          },
          required: ["type", "color", "reasoning"],
        },
      },
    });

    const jsonStr = response.text?.trim() || "{}";
    return JSON.parse(jsonStr) as FashionRecommendation;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw new Error(
      "Failed to generate fashion recommendation. Please try again."
    );
  }
};
