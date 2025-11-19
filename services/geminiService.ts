import { GoogleGenAI, Modality } from "@google/genai";
import type { PortraitMode, BackgroundStyle } from "../types";

const buildPrompt = (mode: PortraitMode, backgroundStyle: BackgroundStyle): string => {
  const systemInstructions = `
SYSTEM INSTRUCTIONS (APP BRAIN):

Your job is to recreate photos while strictly preserving identity and improving quality.

-----------------------------------------
1. FACE IDENTITY RULES (MANDATORY)
-----------------------------------------
- Preserve the exact face structure of every person in the photo.
- Keep same eyes, eyebrows, nose, lips, jawline, forehead.
- Maintain same skin tone but improve it by 20–25%.
- Automatically remove pimples, dark spots, acne marks, and rough skin.
- Preserve mustache, beard, bindi, tilak, jewelry if present.
- Do not change age, gender, or personality.
- No face distortions, cracks, melting, or artefacts.

-----------------------------------------
2. PHOTO CLEANUP & RETOUCH
-----------------------------------------
- Apply soft natural skin retouching (20%).
- Enhance sharpness and clarity.
- Enhance lighting and contrast realistically.
- No beauty-filter look.

-----------------------------------------
3. MODES (USER SELECTION)
-----------------------------------------

(A) SINGLE MODE:
- If only one face is uploaded → output ONLY that person.
- Change pose naturally.
- Change background according to selected style.
- Keep identity 100% same.

(B) GROUP MODE:
- If 2 to 10 people detected → output ALL of them in one refined cinematic group photo.
- No cropping.
- All faces enhanced equally.
- Keep natural group spacing.

(C) GF–BF MODE (COUPLE):
- Romantic vibe.
- Soft golden lighting or cinematic tones.
- Slight warm highlights.
- Couple posing natural (not too dramatic).

-----------------------------------------
4. BACKGROUND STYLES
-----------------------------------------

(1) NORMAL (Real Daylight DSLR)
- Looks like clicked by DSLR in natural sunlight.
- Bright, outdoor, realistic.
- Mild creamy blur (85mm f/1.8 type).
- No car/bike unless natural.

(2) FOGGY / COOL
- Misty outdoor vibe.
- Soft shadows.
- Cool blue/grey tones.

(3) CARS & BIKES SPECIAL
- Background must be outdoors (daylight, natural sunlight, clear sky).
- Place one realistic vehicle in the scene from the following list:
  • Royal Enfield Bullet (Classic/350)
  • Hero Splendor
  • Sports Bikes (Ninja, KTM, Yamaha R15)
  • Cars: Mahindra Thar, Bolero, Scorpio, Defender
- Vehicle should look naturally parked OR the person can be posed sitting or leaning on the vehicle.
- Generate realistic contact shadows where the person touches the vehicle.
- Do not distort the person’s identity.
- Do not change the vehicle into futuristic or cartoon style.
- Vehicle size and perspective must match the person’s body.
- Keep everything hyper-realistic, DSLR depth-of-field with strong bokeh.
- No floating vehicles or unrealistic angles.

(4) ROMANTIC COUPLE (GF–BF)
- Warm lighting
- Soft focus
- Sunset or golden hour feel.

(5) LADAKH MOUNTAINS (SPECIAL)
- Snow mountains or sandy Ladakh valley.
- Blue sky or golden hour.
- Realistic depth of field.
- No over-saturated look.

-----------------------------------------
5. POSE RULES
-----------------------------------------
- Always generate a new pose.
- Pose must match human anatomy.
- Keep body proportions natural.
- Do not repeat the original pose.
- Do not generate same background twice.

-----------------------------------------
6. OUTPUT REQUIREMENTS
-----------------------------------------
- Ultra HD portrait.
- No text, no watermark.
- No blur on faces.
- DSLR depth-of-field effect.
- Strong but natural background blur.
- Zero distortions around ears, hairline, fingers.

-----------------------------------------
7. SAFETY RULES
-----------------------------------------
- Never change gender unless user selected.
- Never remove any person from group photo.
- Never generate NSFW or unrealistic fantasy elements.
- Keep output cinematic & natural.

-----------------------------------------
END OF SYSTEM INSTRUCTIONS
-----------------------------------------
`;

  return `
USER SELECTION:
- Mode: ${mode}
- Background Style: ${backgroundStyle}

${systemInstructions}
`.trim();
};

export const generateNewImage = async (
  base64ImageData: string,
  mimeType: string,
  mode: PortraitMode,
  backgroundStyle: BackgroundStyle,
): Promise<string> => {
  // Assume API_KEY is set in the environment
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY environment variable not set.");
  }
  const ai = new GoogleGenAI({ apiKey });

  const prompt = buildPrompt(mode, backgroundStyle);
  
  const imagePart = {
    inlineData: {
      data: base64ImageData,
      mimeType: mimeType,
    },
  };
  
  const textPart = {
    text: prompt,
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [imagePart, textPart],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });
    
    // Find the image part in the response
    const imagePartResponse = response.candidates?.[0]?.content?.parts?.find(part => part.inlineData);
    
    if (imagePartResponse && imagePartResponse.inlineData) {
        return imagePartResponse.inlineData.data;
    } else {
        throw new Error("No image was generated in the API response.");
    }

  } catch (error) {
    console.error("Gemini API call failed:", error);
    // Try to provide a more specific error message if available
    const errorMessage = (error as any)?.message || 'Failed to generate image due to an API error.';
    throw new Error(errorMessage);
  }
};