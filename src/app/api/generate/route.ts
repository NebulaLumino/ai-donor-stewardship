import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { donorName, givingHistory, giftAmount, programsSupported, eventAttended, orgName, recognitionTier } = body;

    if (!donorName || !giftAmount) {
      return NextResponse.json({ error: "Donor name and gift amount are required." }, { status: 400 });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) return NextResponse.json({ error: "OPENAI_API_KEY not configured." }, { status: 500 });

    const prompt = `You are an expert nonprofit donor relations specialist. Generate a comprehensive donor stewardship package based on:

**Donor Information:**
- Donor Name: ${donorName}
- Organization: ${orgName || "Our Organization"}
- Gift Amount: ${giftAmount}
- Recognition Tier: ${recognitionTier || "Based on gift amount"}
- Giving History: ${givingHistory || "Not specified"}
- Programs Supported: ${programsSupported || "Not specified"}
- Event Attended: ${eventAttended || "Not specified"}

Generate a complete stewardship package with these sections:

## 1. Personalized Thank-You Letter
Write a warm, heartfelt, and personalized thank-you letter to ${donorName}. Include:
- Specific acknowledgment of their ${giftAmount} gift
- Specific mention of the program(s) their gift supports: ${programsSupported || "your chosen priorities"}
- An emotional connection to their generosity
- Specific impact their gift will make
- Invitation to stay connected
- Proper formal closing

## 2. Stewardship Report
Create a stewardship report for this donor including:
- Summary of their giving history
- Impact of their current gift
- Programs/projects their gift funds
- How their giving compares to their past generosity

## 3. Impact Story
Write a compelling 1-paragraph impact story showing how donor gifts like ${donorName}'s translate into real-world change. Make it specific, human, and emotionally resonant.

## 4. Recognition Tier Note
Based on a gift of ${giftAmount}, suggest an appropriate donor recognition tier (e.g., Friend, Patron, Benefactor, Champion, Founder's Circle) and explain the associated recognition benefits.

## 5. Next Steps / Engagement Suggestions
Suggest 2-3 personalized next steps to deepen this donor's relationship (event invitation, volunteer opportunity, program visit, etc.)

Use warm, donor-centered language. Make everything feel personal and genuine, never generic or templated.`;

    const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
      method: "POST",
      headers: { "Authorization": `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], temperature: 0.7, max_tokens: 3000 }),
    });

    if (!response.ok) return NextResponse.json({ error: `DeepSeek API error: ${await response.text()}` }, { status: 502 });
    const data = await response.json();
    return NextResponse.json({ result: data.choices?.[0]?.message?.content || "No content generated." });
  } catch (error: unknown) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Internal server error" }, { status: 500 });
  }
}
