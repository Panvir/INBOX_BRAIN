import pool from "../config/db.js";

function parseTasks(tasks) {
  if (!tasks) return [];
  try {
    const parsed = JSON.parse(tasks);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((task) => {
        if (typeof task === "string") {
          return { text: task, done: false };
        }

        return {
          text: String(task.text || "").trim(),
          done: Boolean(task.done)
        };
      })
      .filter((task) => task.text);
  } catch {
    return [];
  }
}

export async function addMessage(req, res) {
  const { content } = req.body;

  if (!content || !content.trim()) {
    return res.status(400).json({ error: "Message content is required." });
  }

  try {
    const [result] = await pool.query(
      "INSERT INTO messages (content) VALUES (?)",
      [content.trim()]
    );

    res.status(201).json({
      id: result.insertId,
      content: content.trim(),
      summary: null,
      tasks: [],
      priority: null
    });
  } catch (error) {
    console.error("Add message error:", error);
    res.status(500).json({ error: "Could not save message." });
  }
}

export async function getMessages(_req, res) {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM messages ORDER BY created_at DESC"
    );

    res.json(
      rows.map((message) => ({
        ...message,
        tasks: parseTasks(message.tasks)
      }))
    );
  } catch (error) {
    console.error("Get messages error:", error);
    res.status(500).json({ error: "Could not fetch messages." });
  }
}

export async function toggleTask(req, res) {
  const { id, taskIndex } = req.params;

  try {
    const [rows] = await pool.query("SELECT * FROM messages WHERE id = ?", [id]);
    const message = rows[0];

    if (!message) {
      return res.status(404).json({ error: "Message not found." });
    }

    const tasks = parseTasks(message.tasks);
    const index = Number(taskIndex);

    if (!Number.isInteger(index) || index < 0 || index >= tasks.length) {
      return res.status(400).json({ error: "Task not found." });
    }

    tasks[index].done = !tasks[index].done;

    await pool.query("UPDATE messages SET tasks = ? WHERE id = ?", [
      JSON.stringify(tasks),
      id
    ]);

    res.json({
      ...message,
      tasks
    });
  } catch (error) {
    console.error("Toggle task error:", error);
    res.status(500).json({ error: "Could not update task." });
  }
}

export async function deleteMessage(req, res) {
  const { id } = req.params;

  try {
    const [result] = await pool.query("DELETE FROM messages WHERE id = ?", [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Message not found." });
    }

    res.json({ id: Number(id) });
  } catch (error) {
    console.error("Delete message error:", error);
    res.status(500).json({ error: "Could not delete message." });
  }
}
