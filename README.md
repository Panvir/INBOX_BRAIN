# Inbox Brain

A smart inbox dashboard that stores messages, uses OpenAI to summarize updates, extracts tasks, detects priority, and uploads PDF/image files to Cloudinary.

## Tech

- Backend: Node, Express, MySQL, Multer, Cloudinary, OpenAI
- Frontend: React, Vite, Tailwind CSS

## System Snapshot

### Dashboard View

![Dashboard view](docs/screenshots/dashboard.png)

- Shows total messages, high-priority messages, open tasks, and completed tasks.
- Displays analyzed messages with summary, priority badge, extracted tasks, and created time.
- Includes task controls to mark items as `Done` or move them back with `Undo`.
- Includes a delete action for removing a message from the dashboard and database.
- Shows recent pending tasks in a side panel for quick review.
- Supports searching messages/tasks and filtering by priority.

### Add Message View

![Add message view](docs/screenshots/add-message.png)

- Provides a message input box for emails, chat notes, client updates, or reminders.
- `Generate Insights` analyzes the message and creates a summary, task list, and priority.
- `Save Raw Message` stores the message without AI analysis.
- Includes an insights preview panel for generated summaries and tasks.
- Includes file upload support for PDF/image files using Multer and Cloudinary.

## Setup

1. Install dependencies:

```bash
cd backend
npm install

cd ../frontend
npm install
```


```env


2. Start MySQL locally.

The backend creates the `inbox_brain` database and `messages` table automatically:

```sql
CREATE TABLE messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  content TEXT,
  summary TEXT,
  tasks TEXT,
  priority VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

3. Run the app:

```bash
cd backend
npm run dev
```

```bash
cd frontend
npm run dev
```

## API

- Backend runs on `http://localhost:5050`
- `POST /message` saves raw message content
- `GET /messages` returns all messages
- `POST /analyze` analyzes content with OpenAI and saves summary, tasks, and priority
- `PATCH /messages/:id/tasks/:taskIndex` toggles a task between pending and completed
- `DELETE /messages/:id` deletes a message
- `POST /upload` uploads a `file` field to Cloudinary
