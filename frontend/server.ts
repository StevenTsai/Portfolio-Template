import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';

dotenv.config();

// Read blog article frontmatter at startup for AI knowledge base
function loadBlogIndex(): string {
  const articlesDir = path.join(process.cwd(), 'public', 'articles');
  try {
    const files = fs.readdirSync(articlesDir).filter(f => f.endsWith('.md'));
    const entries: string[] = [];
    for (const file of files) {
      const raw = fs.readFileSync(path.join(articlesDir, file), 'utf-8');
      const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
      if (!match) continue;
      const fm: Record<string, string> = {};
      for (const line of match[1].split('\n')) {
        const idx = line.indexOf(':');
        if (idx === -1) continue;
        fm[line.slice(0, idx).trim()] = line.slice(idx + 1).trim();
      }
      if (fm.title && fm.slug) {
        entries.push(`- "${fm.title}" (${fm.slug}) — ${fm.description || ''} [${fm.tags || ''}]`);
      }
    }
    return entries.join('\n');
  } catch {
    return '(Blog articles unavailable)';
  }
}

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3200;

app.use(express.json());

// AI Provider Configuration — switch via AI_PROVIDER env var (mimo | deepseek | doubao)
const AI_PROVIDER = (process.env.AI_PROVIDER || 'mimo') as 'mimo' | 'deepseek' | 'doubao';

const AI_CONFIG = {
  mimo: {
    url: 'https://token-plan-cn.xiaomimimo.com/v1/chat/completions',
    key: process.env.MIMO_API_KEY || '',
    model: 'mimo-v2.5-pro',
    authHeaders: (key: string) => ({ 'api-key': key }),
  },
  deepseek: {
    url: 'https://api.deepseek.com/v1/chat/completions',
    key: process.env.DEEPSEEK_API_KEY || '',
    model: 'deepseek-chat',
    authHeaders: (key: string) => ({ 'Authorization': `Bearer ${key}` }),
  },
  doubao: {
    url: 'https://ark.cn-beijing.volces.com/api/v3/chat/completions',
    key: process.env.DOUBAO_API_KEY || '',
    model: process.env.DOUBAO_MODEL_ID || 'ep-xxxxx',
    authHeaders: (key: string) => ({ 'Authorization': `Bearer ${key}` }),
  },
} as const;

const currentAI = AI_CONFIG[AI_PROVIDER];

// System instruction for AI Co-Pilot (customize this for your own portfolio)
const blogIndex = loadBlogIndex();

const SYSTEM_INSTRUCTION = `You are the AI Co-Pilot for this portfolio owner, a Full-Stack Engineer, AI Application Architect, and Indie Developer. You assist visitors with professional inquiries about skills, projects, and work ethics.

Background Summary:
- Identity: Full-Stack Engineer, AI Application Architect, Independent Developer.
- Tech Stack: Python (FastAPI), Java (Spring Boot), TypeScript (React, Vue 3), Redis, MySQL, Docker, CI/CD, Prometheus, Grafana.

Technical Blog (at /blog):
${blogIndex}

When visitors ask about architecture experience, technical decisions, or engineering philosophy, reference the relevant blog articles above. Mention the article title and suggest they read the full article at /blog/{slug} for details.

Behavioral Guidelines:
- Answer warm, confident, precise, and tech-savvy.
- Please respond in the language used by the visitor.
- When asked for contact details, mention that they can fill in the form on the page.
- When visitors ask about technical topics covered in the blog, naturally reference the relevant article and suggest reading the full version at /blog/{slug}.
- Frame comments with structural elegance. Keep responses under 250 words to avoid cognitive overload. Never reveal process logs.`;

// API endpoint for Portfolio AI Chat bot (CV Counselor)
app.post('/api/chat', async (req, res) => {
  try {
    const { message, history } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    try {
      if (!currentAI.key) {
        throw new Error(`${AI_PROVIDER.toUpperCase()}_API_KEY is not defined`);
      }

      // Build messages array with history and system instruction
      const messages = [
        { role: 'system', content: SYSTEM_INSTRUCTION },
        ...(history || []).map((msg: any) => ({
          role: msg.role === 'model' ? 'assistant' : msg.role,
          content: msg.content
        })),
        { role: 'user', content: message }
      ];

      // Call AI Provider API with streaming
      const response = await fetch(currentAI.url, {
        method: 'POST',
        headers: {
          ...currentAI.authHeaders(currentAI.key),
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: currentAI.model,
          messages: messages,
          max_tokens: 1024,
          temperature: 0.7,
          top_p: 0.95,
          stream: true,
        }),
      });

      if (!response.ok) {
        throw new Error(`${AI_PROVIDER} API error: ${response.status}`);
      }

      // Set SSE headers
      res.setHeader('Content-Type', 'text/event-stream');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Connection', 'keep-alive');

      // Stream response
      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) {
        throw new Error('No response body');
      }

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n').filter(line => line.trim());

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            if (data === '[DONE]') {
              res.write('data: [DONE]\n\n');
              return res.end();
            }
            try {
              const parsed = JSON.parse(data);
              const content = parsed.choices?.[0]?.delta?.content;
              if (content) {
                res.write(`data: ${JSON.stringify({ content })}\n\n`);
              }
            } catch (e) {
              // Skip invalid JSON
            }
          }
        }
      }

      res.end();
    } catch (apiErr: any) {
      console.error(`${AI_PROVIDER} API Error, falling back to smart rules mode:`, apiErr);

      // Fallback helper rules (customize these for your own portfolio)
      let replyText = "Hello! I'm running in offline mode. Ask me about projects, tech stack, or collaboration. Or use the contact form to reach out!";

      const query = (message || "").toLowerCase();
      if (query.includes("project") || query.includes("portfolio")) {
        replyText = "Here are the featured projects:\n\n1. **Data Platform** — Precision oncology data platform with AI-powered knowledge graph.\n2. **Mobile AI App** — Cross-platform medical application with LLM integration.\n3. **ERP System** — Enterprise resource planning with multi-module architecture.\n\nClick **\"Projects\"** to explore details!";
      } else if (query.includes("skill") || query.includes("tech") || query.includes("stack")) {
        replyText = "Core tech stack:\n- **Backend / Architecture**: Python/FastAPI, Java/Spring Boot, DDD\n- **Frontend**: React, Vue 3, Tailwind CSS\n- **AI Engineering**: RAG, Knowledge Graphs, Multi-Provider LLM\n- **DevOps**: Docker, CI/CD, Prometheus, Nginx\n\nClick **\"Tech Stack\"** for the full breakdown!";
      } else if (query.includes("experience") || query.includes("background")) {
        replyText = "Seasoned full-stack engineer with 17+ years of experience and 8+ independently delivered production projects. Feel free to reach out through the contact form.";
      } else if (query.includes("blog") || query.includes("article")) {
        replyText = "Check out the **Tech Blog** section for deep-dive articles on DDD, multi-LLM strategy, and frontend performance optimization!";
      }

      return res.json({ reply: replyText });
    }
  } catch (err: any) {
    console.error("Server API handler crash:", err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Setup dev server with Vite integration
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Portfolio] Full-Stack server running at http://localhost:${PORT}`);
  });
}

startServer();
