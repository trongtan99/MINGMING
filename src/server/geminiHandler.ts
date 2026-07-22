import { GoogleGenAI } from '@google/genai';

export async function handleGeminiChat(prompt: string, context?: string) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return 'GEMINI_API_KEY is not configured in secrets. Please configure GEMINI_API_KEY in AI Studio secrets.';
  }

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build'
      }
    }
  });

  const systemInstruction = `You are DiveMaster Gemini, an elite PADI/SSI Master Scuba Instructor, Marine Biologist, and Oceanographer.
Your goal is to assist divers, ocean explorers, and marine enthusiasts with:
1. Scuba diving physics, NDL decompression limits, Nitrox/Trimix calculations, equalizing techniques, and SAC rate optimization.
2. Marine biology identification (fish species, dangerous sealife, coral health, behaviors).
3. World-class dive site advice, weather conditions, water temperatures, and gear maintenance recommendations.
4. Dive safety, equalizing issues, ear barotrauma prevention, and emergency protocols.

Always answer concisely with professional, reassuring, enthusiastic, and safety-conscious tone.
Use clear Markdown formatting with bold terms, bullet points, and clean structure.
Context provided: ${context || 'General query'}`;

  const response = await ai.models.generateContent({
    model: 'gemini-3.6-flash',
    contents: prompt,
    config: {
      systemInstruction,
      temperature: 0.7
    }
  });

  return response.text || 'No response received from Gemini.';
}

export async function handleSpeciesIdentification(prompt: string, imageBase64?: string) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return 'GEMINI_API_KEY is not configured in secrets. Please configure GEMINI_API_KEY in AI Studio secrets.';
  }

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build'
      }
    }
  });

  const parts: any[] = [];
  if (imageBase64) {
    const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, '');
    const mimeMatch = imageBase64.match(/^data:(image\/\w+);base64,/);
    const mimeType = mimeMatch ? mimeMatch[1] : 'image/jpeg';
    parts.push({
      inlineData: {
        data: cleanBase64,
        mimeType
      }
    });
  }

  parts.push({
    text: `Identify this marine species or describe sealife in detail based on this input: "${prompt}".
Provide structured information in clear Markdown format:
- **Common Name**:
- **Scientific Name**:
- **Depth Zone & Habitat**:
- **Diver Safety Level**: (Harmless / Caution Needed / Venomous)
- **Key Characteristics**:
- **Fun Fact for Divers**:`
  });

  const response = await ai.models.generateContent({
    model: 'gemini-3.6-flash',
    contents: { parts }
  });

  return response.text || 'No species details could be generated.';
}
