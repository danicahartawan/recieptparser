import { Router, type IRouter } from "express";
import multer from "multer";
import { ParseReceiptTextBody } from "@workspace/api-zod";
import { openai } from "@workspace/integrations-openai-ai-server";

const router: IRouter = Router();
const upload = multer({ storage: multer.memoryStorage() });

const SYSTEM_PROMPT = `You are an expert receipt parser. Extract structured data from receipt text and return it as JSON.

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
  "rawText": string,
  "reimbursementEmail": string
}

The "reimbursementEmail" field must contain a complete, professional reimbursement request email with:
- A subject line at the top (format: "Subject: ...")
- A greeting (e.g. "Dear [Manager/Finance Team],")
- Business purpose of the expense (infer a reasonable purpose from the vendor/items if not obvious)
- Date and vendor name
- List of attendees/guests (if identifiable from context, otherwise say "Self")
- Itemized expense breakdown
- Total amount
- A professional closing

Rules:
- All numeric values should be numbers (not strings), representing monetary amounts
- The "items" array must always be present (can be empty array if no items found)
- The "rawText" field should contain the original receipt text passed in
- If the input doesn't look like a receipt, still try to extract whatever you can
- Return ONLY valid JSON, no markdown, no explanation`;

async function parseReceiptText(text: string) {
  const response = await openai.chat.completions.create({
    model: "gpt-5.2",
    max_completion_tokens: 8192,
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: `Parse this receipt:\n\n${text}` },
    ],
    response_format: { type: "json_object" },
  });

  const content = response.choices[0]?.message?.content;
  if (!content) {
    throw new Error("Failed to parse receipt: no response from AI");
  }

  const parsedReceipt = JSON.parse(content);
  parsedReceipt.rawText = text;
  return parsedReceipt;
}

router.post("/receipts/parse", async (req, res) => {
  const parsed = ParseReceiptTextBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request body. Please provide receipt text." });
    return;
  }

  try {
    const result = await parseReceiptText(parsed.data.text);
    res.json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : "An unexpected error occurred";
    res.status(500).json({ error: message });
  }
});

router.post("/receipts/upload", upload.single("file"), async (req, res) => {
  if (!req.file) {
    res.status(400).json({ error: "No file uploaded. Please provide a PDF or image file." });
    return;
  }

  const { LiteParse } = await import("@llamaindex/liteparse");
  const liteparse = new LiteParse();

  const fileBuffer = req.file.buffer;

  let extractedText: string;
  try {
    const result = await liteparse.parse(fileBuffer, true);
    extractedText = result.text || "";

    if (!extractedText.trim()) {
      res.status(400).json({ error: "Could not extract text from the uploaded file. Please try a clearer image or PDF." });
      return;
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to extract text from file";
    res.status(500).json({ error: `File parsing failed: ${message}` });
    return;
  }

  try {
    const result = await parseReceiptText(extractedText);
    res.json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : "An unexpected error occurred";
    res.status(500).json({ error: message });
  }
});

export default router;
