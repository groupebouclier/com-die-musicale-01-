import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const UUID_REGEX = /([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i;

function extractEmbedFromUrl(rawUrl: string): string | null {
  const match = rawUrl.match(UUID_REGEX);
  if (match && match[1]) {
    return `https://suno.com/embed/${match[1]}`;
  }
  return null;
}

async function startServer() {
  const app = express();

  // Résolution sécurisée des liens courts Suno (ex: https://suno.com/s/...)
  app.get('/api/suno-embed', async (req, res) => {
    const raw = typeof req.query.url === 'string' ? req.query.url.trim() : '';
    if (!raw) {
      res.status(400).json({ error: 'URL manquante.' });
      return;
    }

    let parsed: URL;
    try {
      parsed = new URL(raw);
    } catch {
      res.status(400).json({ error: 'Format d’URL invalide.' });
      return;
    }

    const hostname = parsed.hostname.toLowerCase();
    if (hostname !== 'suno.com' && hostname !== 'www.suno.com' && hostname !== 'app.suno.ai') {
      res.status(400).json({ error: 'Seuls les liens suno.com sont acceptés.' });
      return;
    }

    const directEmbed = extractEmbedFromUrl(parsed.pathname);
    if (directEmbed) {
      res.json({ embedUrl: directEmbed });
      return;
    }

    try {
      const response = await fetch(parsed.toString(), {
        method: 'GET',
        redirect: 'follow',
      });
      const finalEmbed = extractEmbedFromUrl(response.url);
      if (finalEmbed) {
        res.json({ embedUrl: finalEmbed });
        return;
      }
      res.status(404).json({ error: 'Impossible d’extraire l’identifiant du morceau Suno.' });
    } catch {
      res.status(502).json({ error: 'Erreur lors de la résolution du lien Suno.' });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
