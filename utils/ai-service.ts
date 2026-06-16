export const AIService = {
  API_KEY: "AIzaSyDrcO8zDXsuLpL867D7H_bPvcFbZqD6oSg",

  async getValidModelName(cleanKey: string) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models?key=${cleanKey}`,
      );
      const data = await response.json();
      if (data.models) {
        const validModels = data.models.filter(
          (m: any) =>
            m.supportedGenerationMethods?.includes("generateContent") &&
            m.name.includes("gemini"),
        );
        if (validModels.length > 0) return validModels[0].name;
      }
    } catch (error) {
      console.warn("Fallo al listar modelos. Intentando defecto.");
    }
    return "models/gemini-1.5-flash";
  },

  // 1. FUNCIÓN PARA LEER (Con manejo de error 429)
  async summarizeURL(targetUrl: string) {
    try {
      const cleanKey = this.API_KEY.trim();
      const modelName = await this.getValidModelName(cleanKey);
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/${modelName}:generateContent?key=${cleanKey}`;

      const requestBody = {
        contents: [
          {
            parts: [
              {
                text: `Eres un asistente de investigación. 
                      1. Si se te pide un concepto, definición o explicación (ej: "¿Qué es el Fog Computing?"), responde con rigor académico.
                      2. Si se te pide información sobre eventos actuales o noticias recientes de la actualidad, tu respuesta debe ser: "Como IA, mi base de datos es limitada para eventos en tiempo real. Por favor, proporcióname la URL de la noticia y yo la resumiré para ti." 
                      3. Si recibes una URL, resúmela y extrae los puntos clave.
                      
                      Entrada del usuario: ${targetUrl}`,
              },
              {
                text: `Devuelve JSON estricto sin comillas dobles adentro: { "title": "...", "bullets": ["...", "..."], "body": "..." }`,
              },
            ],
          },
        ],
        generationConfig: { responseMimeType: "application/json" },
      };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      });

      // Manejo específico para el límite de cuota (429)
      if (response.status === 429) {
        return {
          title: "¡Estamos trabajando mucho!",
          bullets: ["Has alcanzado el límite temporal de consultas."],
          body: "Por favor, espera un minuto e intenta de nuevo. La API de inteligencia artificial se está tomando un breve descanso para seguir funcionando.",
        };
      }

      if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);

      const data = await response.json();
      let aiTextResponse = data.candidates[0].content.parts[0].text;
      aiTextResponse = aiTextResponse
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();
      return JSON.parse(aiTextResponse);
    } catch (error: any) {
      return {
        title: "Error en el Sistema IA",
        bullets: ["Hubo un error de conexión."],
        body: `Detalle técnico: ${error.message}`,
      };
    }
  },

  // 2. FUNCIÓN PARA ESCUCHAR (Voz a Texto con Gemini)
  async transcribeAudio(base64Audio: string) {
    try {
      const cleanKey = this.API_KEY.trim();
      const modelName = await this.getValidModelName(cleanKey);
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/${modelName}:generateContent?key=${cleanKey}`;

      const requestBody = {
        contents: [
          {
            parts: [
              {
                text: "Transcribe exactamente lo que digo en este audio. Si te pido buscar algo, extrae solo el tema principal. Devuelve SOLO el texto resultante, sin comillas ni explicaciones extra.",
              },
              { inlineData: { mimeType: "audio/mp4", data: base64Audio } },
            ],
          },
        ],
      };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      });

      const data = await response.json();
      if (!data.candidates || !data.candidates[0].content) {
        throw new Error("Respuesta de IA vacía");
      }

      return data.candidates[0].content.parts[0].text.trim();
    } catch (error) {
      console.error("Error transcribiendo audio:", error);
      return "No pude entender el audio. Intenta de nuevo.";
    }
  },
};
