import { Router, type IRouter } from "express";
import { ParseReceiptTextBody } from "@workspace/api-zod";
import { openai } from "@workspace/integrations-openai-ai-server";

const router: IRouter = Router();

router.post("/receipts/parse", async (req, res) => {
  const parsed = ParseReceiptTextBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request body. Please provide receipt text." });
    return;
  }

  const { text } = parsed.data;

  const systemPrompt = `You are an expert receipt parser. Extract structured data from receipt text and return it as JSON.

Return a JSON object with these fields (use null for missing fields):
{
  "storeName": string | null,
  "storeAddress": string | null,
  "date": string | null,
  "time": string | null,
  "items": [
    {
      "name": string,
      "quantity": number | null,
      "unitPrice": number | null,
      "totalPrice": number | null
    }
  ],
  "subtotal": number | null,
  "tax": number | null,
  "tip": number | null,
  "total": number | null,
  "paymentMethod": string | null,
  "currency": string | null,
  "receiptNumber": string | null,
  "rawText": string
}

Rules:
- All numeric values should be numbers (not strings), representing monetary amounts
- The "items" array must always be present (can be empty array if no items found)
- The "rawText" field should contain the original receipt text passed in
- If the input doesn't look like a receipt, still try to extract whatever you can
- Return ONLY valid JSON, no markdown, no explanation`;

  const response = await openai.chat.completions.create({
    model: "gpt-5.2",
    max_completion_tokens: 8192,
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: `Parse this receipt:\n\n${text}` },
    ],
    response_format: { type: "json_object" },
  });

  const content = response.choices[0]?.message?.content;
  if (!content) {
    res.status(500).json({ error: "Failed to parse receipt: no response from AI" });
    return;
  }

  const parsedReceipt = JSON.parse(content);
  parsedReceipt.rawText = text;

  res.json(parsedReceipt);
});

export default router;
