import OpenAI from "openai";
import pool from "../config/db.js";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

function buildMockAnalysis(content) {
  const sentences = content
    .split(/[.!?]/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);

  const taskPatterns = [
    /need to ([^.!?]+)/gi,
    /please ([^.!?]+)/gi,
    /send ([^.!?]+)/gi,
    /update ([^.!?]+)/gi,
    /reschedule ([^.!?]+)/gi
  ];

  const tasks = [];
  for (const pattern of taskPatterns) {
    for (const match of content.matchAll(pattern)) {
      const task = match[0].trim().replace(/^please\s+/i, "");
      if (!tasks.some((existing) => existing.toLowerCase() === task.toLowerCase())) {
        tasks.push(task.charAt(0).toUpperCase() + task.slice(1));
      }
    }
  }

  const priority = /urgent|important|asap|deadline|leadership|tomorrow|today/i.test(content)
    ? "High"
    : /soon|follow up|meeting|client/i.test(content)
      ? "Medium"
      : "Low";

  return {
    summary: sentences[0]
      ? `${sentences[0].slice(0, 140)}${sentences[0].length > 140 ? "..." : ""}`
      : "Message needs review.",
    tasks: tasks.slice(0, 5),
    priority
  };
}

function parseAiOutput(aiOutput) {
  if (!aiOutput) {
    throw new Error("Empty AI response");
  }

  try {
    const parsed = JSON.parse(aiOutput);
    return parsed;
  } catch {
    const cleaned = aiOutput
      .trim()
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/```$/i, "")
      .trim();

    return JSON.parse(cleaned);
  }
}

function normalizePriority(priority) {
  const value = String(priority || "Medium")
    .trim()
    .replace(/^(high|medium|low)$/i, (match) => match[0].toUpperCase() + match.slice(1).toLowerCase());
  return ["High", "Medium", "Low"].includes(value) ? value : "Medium";
}

export async function analyzeMessage(req, res) {
  const { content } = req.body;

  if (!content || !content.trim()) {
    return res.status(400).json({ error: "Message content is required." });
  }

  const prompt = `
You are an intelligent assistant.

Analyze the following message and return output in JSON format:

{
  "summary": "short summary",
  "tasks": ["task1", "task2"],
  "priority": "High/Medium/Low"
}

Message:
"${content}"
`;

  try {
    let parsed;

    if (process.env.USE_MOCK_AI === "true") {
      parsed = buildMockAnalysis(content);
    } else {
      const response = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }]
      });

      const aiOutput = response.choices[0].message.content;
      parsed = parseAiOutput(aiOutput);
    }

    const summary = String(parsed.summary || "").trim();
    const tasks = Array.isArray(parsed.tasks)
      ? parsed.tasks
          .map((task) => ({
            text: String(typeof task === "string" ? task : task.text || "").trim(),
            done: Boolean(task.done)
          }))
          .filter((task) => task.text)
      : [];
    const priority = normalizePriority(parsed.priority);

    const [result] = await pool.query(
      "INSERT INTO messages (content, summary, tasks, priority) VALUES (?, ?, ?, ?)",
      [content.trim(), summary, JSON.stringify(tasks), priority]
    );

    res.status(201).json({
      id: result.insertId,
      content: content.trim(),
      summary,
      tasks,
      priority
    });
  } catch (error) {
    console.error("Analyze message error:", error);
    res.status(500).json({
      error: "Could not analyze message.",
      details: error.message
    });
  }
}
