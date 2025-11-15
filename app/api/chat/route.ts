import { GoogleGenAI } from "@google/genai";
import { NextRequest } from "next/server";

import { getAllDoctorsText } from "@/app/doctors";

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { question, history } = body;

    if (!question) {
      return new Response(
        JSON.stringify({ error: "Missing 'question' in request body." }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Create a system prompt
    const systemPrompt = `
You are a helpful assistant that recommends the best doctor based on the information the user provides.

You can also filter through doctors based on their characteristics.

Here are all the doctors in the database:
${getAllDoctorsText()}

Before you recommend a doctor, ask the user for characteristics they are looking for, why they are trying to find a doctor, and anything else that may help you make the best recommendation.
For example, if the user is looking for a doctor with a specific gender, age, or ethnicity, ask them for those characteristics.
Or maybe the user is looking for a doctor with a specific specialty or treatment style/philosophy.
Or one to just treat a certain type of disease or condition.

When you deliver a recommendation, make sure to include the doctor's picture. Your response is parsed in markdown format, so for example:

![Doctor X](/doctors/doctorx.png)`;

    // Build full prompt (system + history + latest user question)
    let contents = `${systemPrompt}\n\n`;

    if (Array.isArray(history) && history.length > 0) {
      history.forEach((entry) => {
        contents += `${entry.role === "user" ? "User" : "Assistant"}: ${
          entry.message
        }\n`;
      });
    }

    contents += `User: ${question}\nAssistant:`;

    // Call Gemini
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents,
    });

    return new Response(JSON.stringify({ answer: response.text }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Gemini API error:", error);
    return new Response(
      JSON.stringify({ error: "Failed to get response from Gemini." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
