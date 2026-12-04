// IA Gemini - listo en programacion
// IA Cerebras - en espera
// IA Groq - en espera
import { ApiError, GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.EXPO_PUBLIC_Gemini_key || "",
});

async function askgemini(pregunta) {
  let respons;
  try {
    respons = await ai.models.generateContent({
      model: "gemini-3.1-flash-lite",
      contents: [pregunta],
      config: {
        thinkingConfig: {
          thinkingLevel: "MINIMAL",
        },
        systemInstruction:
          "Voce vai ser um professor que explicara de forma simple y solida sobre: residuos, reciclagem y microplasticos, etc..",
      },
    });
    // let e = new ApiError()
    // e.status
    // console.log(respons)
    // if () {
    // }
  } catch (error) {
    console.error("Erro ao chamar o Gemini:\n", error);
  }
  return respons;
}
export default function GestorModelos(pregunta) {
  let respuestaGemini = askgemini(pregunta);
  console.log(respuestaGemini)
  let respuestaCerebras;
  let respuestaGroq;
}
