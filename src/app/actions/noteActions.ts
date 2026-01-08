"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createSummaryAction(formData: FormData) {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;
  const apiKey = process.env.GEMINI_API_KEY;

  try {
    // Using the simplest, most stable endpoint for free-tier keys
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `Summarize this text: ${content}` }] }],
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("GOOGLE API ERROR:", JSON.stringify(data, null, 2));
      throw new Error("AI Service Error - Check terminal");
    }

    const summaryText = data.candidates[0].content.parts[0].text;

    // Save to Neon
    await prisma.note.create({
      data: {
        title,
        content,
        summary: summaryText,
      },
    });

    revalidatePath("/");
  } catch (error: any) {
    console.error("ACTION ERROR:", error.message);
    throw new Error("Failed to save summary.");
  }
}