import type { APIRoute } from "astro";
import { GoogleGenerativeAI } from "@google/generative-ai";

export const POST: APIRoute = async (context: any) => {
  
  // 1. Detección Request
  let request = context.request;
  if (!request && typeof context.json === 'function') {
    request = context;
  }

  if (!request) {
    return new Response(JSON.stringify({ error: "Error interno" }), { status: 500 });
  }

  const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY || import.meta.env?.GOOGLE_GENERATIVE_AI_API_KEY;

  if (!apiKey) {
    return new Response(JSON.stringify({ error: "Falta API Key" }), { status: 500 });
  }

  try {
    let body;
    try {
      const reqClone = request.clone ? request.clone() : request; 
      body = await reqClone.json();
    } catch (e) {
      return new Response(JSON.stringify({ error: "Body inválido" }), { status: 400 });
    }

    const { message, firstName } = body;

    const genAI = new GoogleGenerativeAI(apiKey);
    
    const prompt = `
      Actúa como LAIA, asistente de Leo Galeano. Analiza:
      Mensaje: "${message || ''}" de ${firstName || 'Usuario'}.
      
      Responde SOLO JSON válido:
      {
        "category": "Negocio, Soporte, Recruiter, Spam, Otro",
        "urgency": "Alta, Media, Baja",
        "sentiment": "Positivo, Neutro, Negativo",
        "summary": "Resumen max 10 palabras",
        "suggested_action": "Acción sugerida"
      }
    `;

    let text;

    try {
      // INTENTO A: La joya de la corona (2.5)
      console.log("🚀 Intentando con Gemini 2.5...");
      const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
      const result = await model.generateContent(prompt);
      const response = await result.response;
      text = response.text();
      
    } catch (error: any) {
      console.warn(`⚠️ Gemini 2.5 falló (${error.status || error.message}). Cambiando a respaldo...`);
      
      // INTENTO B: LA VIEJA CONFIABLE (1.5 Flash)
      // Esta versión es rock-solid y tiene el mejor free tier.
      console.log("🛡️ Activando escudo: Gemini 1.5 Flash");
      const modelFallback = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      const resultFallback = await modelFallback.generateContent(prompt);
      const responseFallback = await resultFallback.response;
      text = responseFallback.text();
    }

    // Limpieza y Respuesta
    let cleanJson = text.replace(/```json/g, "").replace(/```/g, "").trim();
    const firstBracket = cleanJson.indexOf("{");
    const lastBracket = cleanJson.lastIndexOf("}");
    if (firstBracket !== -1 && lastBracket !== -1) {
      cleanJson = cleanJson.substring(firstBracket, lastBracket + 1);
    }

    let parsedData;
    try {
      parsedData = JSON.parse(cleanJson);
    } catch (e) {
      parsedData = { summary: text, category: "General" };
    }

    const analysisString = `
[ANÁLISIS DE LAIA]
📂 Categoría: ${parsedData.category || "General"}
🔥 Urgencia: ${parsedData.urgency || "Normal"}
mood Sentimiento: ${parsedData.sentiment || "Neutro"}
📝 Resumen: ${parsedData.summary || "Sin resumen"}
    `.trim();

    return new Response(JSON.stringify({ analysis: analysisString }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });

  } catch (error: any) {
    console.error("❌ LAIA no disponible (Ambos modelos fallaron):", error.message);
    return new Response(JSON.stringify({ analysis: "Análisis no disponible por alta demanda." }), { status: 200 });
  }
};