export const AIService = {
  API_KEY: process.env.EXPO_PUBLIC_AI_KEY || "",

  async getValidModelName() {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models?key=${this.API_KEY}`,
      );
      const data = await response.json();
      if (data.models) {
        const valid = data.models.filter(
          (m: any) =>
            m.supportedGenerationMethods?.includes("generateContent") &&
            m.name.includes("gemini"),
        );
        if (valid.length > 0) return valid[0].name;
      }
    } catch (e) {
      console.warn("Fallo autoselección, usando respaldo.");
    }
    return "models/gemini-1.5-flash";
  },

  async getBaseUrl() {
    const model = await this.getValidModelName();
    return `https://generativelanguage.googleapis.com/v1beta/${model}:generateContent?key=${this.API_KEY}`;
  },

  async summarizeURL(targetUrl: string) {
    try {
      const response = await fetch(await this.getBaseUrl(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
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
        }),
      });

      if (response.status === 429) {
        return {
          title: "Límite alcanzado",
          bullets: ["Espera un momento."],
          body: "Has excedido el límite de la API.",
        };
      }

      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const data = await response.json();
      let text = data.candidates[0].content.parts[0].text
        .replace(/```json|```/g, "")
        .trim();
      return JSON.parse(text);
    } catch (error: any) {
      return {
        title: "Error",
        bullets: ["Fallo de conexión"],
        body: error.message,
      };
    }
  },

  async transcribeAudio(base64Audio: string) {
    if (!base64Audio || base64Audio.length < 50)
      return "No se pudo grabar audio.";

    try {
      const response = await fetch(await this.getBaseUrl(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: "Transcribe exactamente lo que digo en este audio. Si te pido buscar algo, extrae solo el tema principal. Devuelve SOLO el texto resultante, sin comillas ni explicaciones extra.",
                },
                { inlineData: { mimeType: "audio/wav", data: base64Audio } },
              ],
            },
          ],
        }),
      });

      const data = await response.json();
      if (!data.candidates?.[0]?.content?.parts?.[0]?.text)
        throw new Error("Respuesta vacía");

      return data.candidates[0].content.parts[0].text.trim();
    } catch (error) {
      return "Error al procesar el audio.";
    }
  },
};
