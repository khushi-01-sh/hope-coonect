import { GoogleGenAI, Type } from "@google/genai";
import { Orphanage } from "../types";
import { FALLBACK_ORPHANAGES } from "../constants";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
};

export const fetchOrphanagesByLocation = async (location: string): Promise<Orphanage[]> => {
  const ai = getClient();
  
  // Logic to handle fallback search locally
  const getFallbackMatches = () => {
    const matches = FALLBACK_ORPHANAGES.filter(o => 
      o.location.toLowerCase().includes(location.toLowerCase()) || 
      o.address.toLowerCase().includes(location.toLowerCase())
    );
    // If specific match found, return it. If not, return ALL fallback data so the user sees something.
    return matches.length > 0 ? matches : FALLBACK_ORPHANAGES;
  };

  if (!ai) {
    console.warn("No API Key found, using fallback data.");
    return getFallbackMatches();
  }

  try {
    const prompt = `Generate a realistic list of 4-6 fictional orphanages located in or near ${location}. 
    Return the data in strict JSON format. Each orphanage should have a unique ID, a believable name, specific address in ${location}, 
    number of children (between 10-100), a heartwarming description (approx 2 sentences), 
    urgent needs (2-3 items with quantity and urgency), history (1 sentence), contact info, and founded year.
    For the imageUrl, use a placeholder string "https://picsum.photos/seed/{id}/800/600".
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              name: { type: Type.STRING },
              location: { type: Type.STRING },
              address: { type: Type.STRING },
              childCount: { type: Type.INTEGER },
              description: { type: Type.STRING },
              imageUrl: { type: Type.STRING },
              urgentNeeds: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    item: { type: Type.STRING },
                    quantity: { type: Type.STRING },
                    urgency: { type: Type.STRING, enum: ['High', 'Medium', 'Low'] }
                  }
                }
              },
              history: { type: Type.STRING },
              contactEmail: { type: Type.STRING },
              contactPhone: { type: Type.STRING },
              foundedYear: { type: Type.INTEGER }
            }
          }
        }
      }
    });

    if (response.text) {
      const data = JSON.parse(response.text) as Orphanage[];
      // Fix image URLs if the model didn't perfectly follow the template
      return data.map(item => ({
        ...item,
        imageUrl: `https://picsum.photos/seed/${item.id}/800/600`
      }));
    }
    return getFallbackMatches();
  } catch (error) {
    console.error("Gemini API Error:", error);
    return getFallbackMatches();
  }
};