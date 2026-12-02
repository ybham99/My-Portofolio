import express from 'express';
import type { Request, Response } from 'express';
import cors from 'cors';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import type { GuestbookComment, ContactMessage } from './types.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const DATA_DIR = path.join(__dirname, '../data');
const COMMENTS_FILE = path.join(DATA_DIR, 'guestbook.json');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');

app.use(cors());
app.use(express.json());

async function ensureStorage(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  for (const file of [COMMENTS_FILE, MESSAGES_FILE]) {
    try {
      await fs.access(file);
    } catch {
      await fs.writeFile(file, JSON.stringify([], null, 2), 'utf-8');
    }
  }
}

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('/api/comments', async (_req: Request, res: Response) => {
  try {
    const raw = await fs.readFile(COMMENTS_FILE, 'utf-8');
    const comments: GuestbookComment[] = JSON.parse(raw);
    res.json(comments);
  } catch {
    res.status(500).json({ error: 'Gagal memuat daftar komentar.' });
  }
});

app.post('/api/comments', async (req: Request, res: Response) => {
  const { name, role, message } = req.body as Partial<GuestbookComment>;

  if (!name?.trim() || !message?.trim()) {
    res.status(400).json({ error: 'Nama dan pesan wajib diisi.' });
    return;
  }

  try {
    const raw = await fs.readFile(COMMENTS_FILE, 'utf-8');
    const comments: GuestbookComment[] = JSON.parse(raw);

    const newComment: GuestbookComment = {
      id: crypto.randomUUID(),
      name: name.trim().slice(0, 60),
      role: role?.trim().slice(0, 60) || 'Visitor',
      message: message.trim().slice(0, 500),
      createdAt: new Date().toISOString(),
    };

    comments.unshift(newComment);
    await fs.writeFile(COMMENTS_FILE, JSON.stringify(comments, null, 2), 'utf-8');
    res.status(201).json(newComment);
  } catch {
    res.status(500).json({ error: 'Gagal menyimpan komentar.' });
  }
});

app.post('/api/contact', async (req: Request, res: Response) => {
  const { name, email, subject, message } = req.body as Partial<ContactMessage>;

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    res.status(400).json({ error: 'Nama, email, dan pesan wajib diisi.' });
    return;
  }

  try {
    const raw = await fs.readFile(MESSAGES_FILE, 'utf-8');
    const messages: ContactMessage[] = JSON.parse(raw);

    const newMessage: ContactMessage = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: email.trim(),
      subject: subject?.trim() || 'Portfolio Inquiry',
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };

    messages.unshift(newMessage);
    await fs.writeFile(MESSAGES_FILE, JSON.stringify(messages, null, 2), 'utf-8');
    res.status(201).json({ success: true, data: newMessage });
  } catch {
    res.status(500).json({ error: 'Gagal mengirim pesan.' });
  }
});

ensureStorage().then(() => {
  app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
  });
});