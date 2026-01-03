
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generatePoopMonster = async (durationMinutes: number) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `根据一个 ${durationMinutes} 分钟的如厕时间，生成一个搞笑的、RPG风格的“噗噗怪兽”。包含名称、稀有度等级（Common, Rare, Epic, Legendary）和一段简短幽默的描述。请使用中文返回 JSON。`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          rarity: { type: Type.STRING, enum: ['Common', 'Rare', 'Epic', 'Legendary'] },
          description: { type: Type.STRING },
          emoji: { type: Type.STRING, description: 'A single emoji representing this monster' }
        },
        required: ["name", "rarity", "description", "emoji"]
      }
    }
  });
  return JSON.parse(response.text);
};

export const generateGodComment = async (location: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `为位于 ${location} 的厕所生成一段非常搞笑、简短的“神评”。请使用中文网络流行语。`,
  });
  return response.text;
};

export const generateBroadcast = async () => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `为一个“如厕社交”App生成一段简短的广播消息，宣布某个虚构用户的史诗级成就（例如：某人在腾讯大厦蹲坑40分钟，打破了楼层记录）。语气要幽默、带有RPG风格，必须使用中文。`,
  });
  return response.text;
};

/**
 * 核心：利用 Gemini 2.5 的 Google Maps 工具进行区域和路况深度分析
 */
export const getAreaAnalysis = async (lat: number, lng: number) => {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `我目前位于坐标 (${lat}, ${lng})。请结合 Google Maps 实时数据，告诉我这片区域叫什么，周围有哪些重要的写字楼或地标。同时，特别分析一下周边的交通路况，给出一个幽默的“蹲坑建议”（比如路况太堵，建议多呆一会儿）。请使用中文。`,
    config: {
      tools: [{ googleMaps: {} }],
      toolConfig: {
        retrievalConfig: {
          latLng: {
            latitude: lat,
            longitude: lng
          }
        }
      }
    },
  });

  const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
  const mapLinks = chunks
    .filter((c: any) => c.maps)
    .map((c: any) => ({
      title: c.maps.title || '前往该据点',
      uri: c.maps.uri
    }));

  return {
    text: response.text,
    links: mapLinks
  };
};

export const findNearbyToilets = async (lat: number, lng: number) => {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: "请搜索我附近的公厕、办公楼或商场厕所。告诉我名字、大约距离，并提供最准确的信息。请使用中文。",
    config: {
      tools: [{ googleMaps: {} }],
      toolConfig: {
        retrievalConfig: {
          latLng: {
            latitude: lat,
            longitude: lng
          }
        }
      }
    },
  });

  const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
  const mapLinks = chunks
    .filter((c: any) => c.maps)
    .map((c: any) => ({
      title: c.maps.title || '查看详情',
      uri: c.maps.uri
    }));

  return {
    text: response.text,
    links: mapLinks
  };
};
