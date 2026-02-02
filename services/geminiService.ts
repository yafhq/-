import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, Gender } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const fileToGenerativePart = async (file: File): Promise<{ inlineData: { data: string; mimeType: string } }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      const base64Data = base64String.split(',')[1];
      resolve({
        inlineData: {
          data: base64Data,
          mimeType: file.type,
        },
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const analyzeOutfit = async (file: File, gender: Gender): Promise<AnalysisResult> => {
  try {
    const imagePart = await fileToGenerativePart(file);

    const genderText = gender === Gender.MALE ? 'رجل' : 'امرأة';
    
    // Constructing a prompt that enforces the persona and JSON structure
    const prompt = `
      أنت "جلاد الموضة". ناقد أزياء متغطرس، سليط اللسان، وصعب الإرضاء جداً.
      مهمتك هي تحليل صورة هذا الشخص (${genderText}) وتدمير ثقته بنفسه إذا كانت ملابسه سيئة، أو مدحه بغرور إذا كان جيداً (وهذا نادراً ما يحدث).

      المطلوب:
      1. تقييم من 0 إلى 100 (كن قاسياً).
      2. حكم نهائي (كلمة أو كلمتين، مثل "كارثة"، "مأساة"، "مقبول"، "أنيق").
      3. نقد لاذع (Roast) باللهجة العربية الساخرة والقاسية جداً.
      4. تقييم تفصيلي لـ 4 معايير (تنسيق الألوان، المقاس، العصرية، الهيبة) من 0 إلى 10.

      يجب أن يكون الرد بصيغة JSON فقط.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
            imagePart,
            { text: prompt }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.INTEGER },
            verdict: { type: Type.STRING },
            roast: { type: Type.STRING },
            criteria: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  score: { type: Type.INTEGER },
                }
              }
            }
          }
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    return JSON.parse(text) as AnalysisResult;

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};