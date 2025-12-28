
import { GoogleGenAI } from "@google/genai";

export const getProductBenefits = async (productName: string, description: string): Promise<string> => {
  try {
    // Initializing GoogleGenAI using strictly process.env.API_KEY as per the library guidelines
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Berikan 3-4 poin singkat mengenai manfaat kesehatan dari ${productName} (${description}). Gunakan bahasa Indonesia yang ramah pelanggan UMKM. Gunakan format poin-poin.`,
    });
    
    // The .text property is a getter that returns string | undefined
    return response.text || "Manfaat produk sedang dalam proses pemuatan.";
  } catch (error) {
    console.error("Error fetching benefits from Gemini:", error);
    return "Manfaat produk belum tersedia untuk saat ini.";
  }
};
