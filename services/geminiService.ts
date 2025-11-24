import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getFunFact = async (century: number, isBc: boolean, specificYear?: number): Promise<string> => {
  const period = isBc ? `${century}e eeuw voor Christus` : `${century}e eeuw na Christus`;
  const subject = specificYear 
    ? `het jaar ${specificYear} (${isBc ? 'v.Chr.' : 'n.Chr.'})` 
    : `de ${period}`;

  const prompt = `
    Je bent een geschiedenisleraar voor middelbare scholieren (brugklas, 12 jaar).
    De leerling heeft net een goed antwoord gegeven over ${subject}.
    
    Geef één heel kort, leuk en interessant feitje over ${subject}. 
    Houd het simpel, grappig of spannend.
    Maximaal 1 of 2 zinnen.
    Schrijf in het Nederlands.
    Begin NIET met "Gefeliciteerd" of "Goed zo", geef alleen het feitje.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Wist je dat geschiedenis vol verrassingen zit?";
  } catch (error) {
    console.error("Gemini error:", error);
    return "De tijdmachine hapert even! Geen feitje beschikbaar.";
  }
};