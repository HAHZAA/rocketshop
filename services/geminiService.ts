

import { GoogleGenAI, Type, Modality } from "@google/genai";
import type { AdminProduct } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateDesignIdeas = async (prompt: string): Promise<string[]> => {
  try {
    const fullPrompt = `You are a creative assistant for RocketShop, a clothing brand for Gen-Z with a fun, space-themed vibe. Your tone is playful, witty, and authentic. A user wants design ideas based on the theme: "${prompt}". Generate 3 short, catchy, and creative slogans or text-based design ideas that would look cool on a t-shirt or hoodie. Return them as a simple array of strings in your response. For example: ["Slogan 1", "Slogan 2", "Slogan 3"]`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: fullPrompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.STRING,
          },
        },
      }
    });

    const text = response.text.trim();
    // Clean up potential markdown formatting from the response
    const cleanedText = text.replace(/^```json\n?/, '').replace(/```$/, '');
    const ideas = JSON.parse(cleanedText);
    
    if (Array.isArray(ideas) && ideas.every(item => typeof item === 'string')) {
      return ideas;
    }
    return ["Could not parse ideas from response."];

  } catch (error) {
    console.error("Error generating design ideas:", error);
    if (error instanceof Error) {
        return [`Error: ${error.message}`];
    }
    return ["An unknown error occurred."];
  }
};

export const generateMarketingCopy = async (product: AdminProduct, copyType: string, tone: string): Promise<string> => {
    try {
        const fullPrompt = `
You are a marketing expert for RocketShop, a fun, space-themed apparel brand for Gen-Z. 
Your tone is playful, witty, and authentic.

Generate a compelling "${copyType}" for the following product:
- Product Name: "${product.name}"
- Category: "${product.category}"
- Price: $${product.price.toFixed(2)}

The tone of voice for the copy should be: "${tone}".

Please return only the generated marketing text, without any extra formatting, titles, or preamble.
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: fullPrompt,
        });

        return response.text.trim();

    } catch (error) {
        console.error("Error generating marketing copy:", error);
        if (error instanceof Error) {
            return `Error: ${error.message}`;
        }
        return "An unknown error occurred while generating copy.";
    }
};


export const generateProductMockup = async (
    baseProductImage: string, // base64 string
    designImage: string,    // base64 string
    prompt: string
): Promise<string> => {
    try {
        // Helper to remove data URL prefix if it exists
        const getBase64Data = (data: string) => data.startsWith('data:') ? data.split(',')[1] : data;

        const productPart = {
            inlineData: {
                mimeType: 'image/jpeg',
                data: getBase64Data(baseProductImage),
            },
        };
        const designPart = {
            inlineData: {
                mimeType: 'image/png', // Assuming user design might have transparency
                data: getBase64Data(designImage),
            },
        };
        const textPart = { text: prompt };

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [productPart, designPart, textPart],
            },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });
        
        // Extract the generated image data
        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                return part.inlineData.data; // Return the raw base64 data
            }
        }

        throw new Error("No image was generated in the response.");

    } catch (error) {
        console.error("Error generating product mockup:", error);
        if (error instanceof Error) {
            throw new Error(`AI generation failed: ${error.message}`);
        }
        throw new Error("An unknown error occurred during AI image generation.");
    }
};