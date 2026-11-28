import express from 'express';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, Type, ThinkingLevel } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '1mb' }));

app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  next();
});

const PORT = 3000;

app.get('/privacy-policy', (_req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Privacy Policy — YASHOOB</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; background: #060913; color: #e2e8f0; line-height: 1.65; margin: 0; padding: 32px 20px; }
    main { max-width: 760px; margin: 0 auto; background: #0d1426; border: 1px solid rgba(148,163,184,0.16); border-radius: 20px; padding: 32px; }
    h1, h2 { color: #ffffff; }
    h1 { font-size: 1.75rem; margin-top: 0; }
    h2 { font-size: 1.125rem; margin-top: 1.75rem; color: #60a5fa; }
    p, li { color: #cbd5e1; font-size: 0.95rem; }
    a { color: #60a5fa; }
  </style>
</head>
<body>
  <main>
    <h1>Privacy Policy — YASHOOB</h1>
    <p>Effective Date: November 28, 2026</p>
    <p>YASHOOB ("Discover More. Know More.") is designed with a privacy-first architecture. We do not sell personal data, require mandatory account registration, or embed third-party advertising trackers.</p>
    <h2>1. Information Stored on Your Device</h2>
    <p>Your saved facts, knowledge cards, generated scripts, titles, SEO packages, recently viewed history, theme preference, optional display name, and feedback notes are stored locally on your device via browser/app storage. You can delete this data at any time from Profile &gt; Privacy &amp; Data Controls or by clearing app storage.</p>
    <h2>2. AI Generation &amp; Grounded Search Requests</h2>
    <p>When you submit a topic to the AI Creator Studio or tap Refresh/Fetch Live Trends, your query is transmitted over encrypted HTTPS to our backend API server and processed by Google Gemini API (with Google Search grounding when requested). We do not store your prompts on our server after returning the response, and no API credentials are stored in the client app.</p>
    <h2>3. Permissions</h2>
    <p>The Android application requests only network access permissions (<code>INTERNET</code> and <code>ACCESS_NETWORK_STATE</code>) required to load live knowledge updates and AI creator outputs. It does not request camera, microphone, contacts, or location permissions.</p>
    <h2>4. Children's Privacy</h2>
    <p>YASHOOB is an educational knowledge and content creation tool intended for general audiences and creators aged 13 and older. We do not knowingly collect personal information from children.</p>
    <h2>5. Contact</h2>
    <p>For privacy questions or data deletion inquiries, contact: <a href="mailto:yashrajyewale1713@gmail.com">yashrajyewale1713@gmail.com</a></p>
  </main>
</body>
</html>`);
});

app.get('/.well-known/assetlinks.json', (_req, res) => {
  const fingerprint = process.env.ANDROID_SHA256_FINGERPRINT?.trim();
  if (!fingerprint) {
    res.json([]);
    return;
  }
  res.json([
    {
      relation: ['delegate_permission/common.handle_all_urls'],
      target: {
        namespace: 'android_app',
        package_name: 'com.yashoob.app',
        sha256_cert_fingerprints: [fingerprint],
      },
    },
  ]);
});

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function withRetry<T>(fn: () => Promise<T>, retries = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      const status = (err as { status?: number })?.status;
      if (status && status >= 400 && status < 500 && status !== 429) {
        throw err;
      }
      if (attempt < retries) {
        await new Promise((r) => setTimeout(r, 600 * Math.pow(2, attempt)));
      }
    }
  }
  throw lastError;
}

function formatApiError(err: unknown): { status: number; message: string } {
  const e = err as { status?: number; message?: string };
  const status = typeof e?.status === 'number' ? e.status : 500;
  const raw = e?.message ?? 'Unexpected AI service error.';
  if (status === 400 || raw.includes('API_KEY_INVALID')) {
    return {
      status: 400,
      message: 'The configured Gemini API key appears invalid. Please verify GEMINI_API_KEY in Settings > Secrets.',
    };
  }
  if (status === 403 || raw.includes('PERMISSION_DENIED')) {
    return {
      status: 403,
      message: 'Gemini API access denied. Check your GEMINI_API_KEY permissions in Settings > Secrets.',
    };
  }
  if (status === 429 || raw.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      message: 'Rate limit reached on the Gemini API. Please wait a moment and try again.',
    };
  }
  return { status, message: raw };
}

function extractJsonFromText<T>(text: string, fallback: T): T {
  const trimmed = text.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : trimmed;
  try {
    return JSON.parse(candidate) as T;
  } catch {
    const firstBrace = candidate.indexOf('{');
    const firstBracket = candidate.indexOf('[');
    const start =
      firstBrace === -1
        ? firstBracket
        : firstBracket === -1
          ? firstBrace
          : Math.min(firstBrace, firstBracket);
    if (start !== -1) {
      const endChar = candidate[start] === '[' ? ']' : '}';
      const end = candidate.lastIndexOf(endChar);
      if (end > start) {
        try {
          return JSON.parse(candidate.slice(start, end + 1)) as T;
        } catch {
          return fallback;
        }
      }
    }
    return fallback;
  }
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    aiConfigured: Boolean(getAiClient()),
    timestamp: new Date().toISOString(),
  });
});

app.post('/api/ai/generate', async (req, res) => {
  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      error:
        'Gemini API key is not configured on the server. Add GEMINI_API_KEY in Settings > Secrets to generate AI content.',
    });
    return;
  }

  const { tool, topic, category, contentType, tone, visualStyle, aspectRatio } = req.body ?? {};

  if (!tool || typeof tool !== 'string') {
    res.status(400).json({ error: 'Missing required tool identifier.' });
    return;
  }

  const cleanTopic = typeof topic === 'string' ? topic.trim() : '';
  const cleanCategory = typeof category === 'string' && category.trim() ? category.trim() : 'Science';
  const cleanType = typeof contentType === 'string' && contentType.trim() ? contentType.trim() : 'YouTube Shorts';
  const cleanTone = typeof tone === 'string' && tone.trim() ? tone.trim() : 'Curious & Engaging';

  try {
    if (tool === 'idea') {
      const response = await withRetry(() =>
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: `Generate 5 high-retention, original video ideas for "${cleanType}" in the "${cleanCategory}" category.${cleanTopic ? ` Focus around: "${cleanTopic}".` : ''} Tone: ${cleanTone}. Each idea must feel fresh, educational, and visually compelling.`,
          config: {
            systemInstruction:
              'You are a senior YouTube & Instagram educational content strategist. Output crisp, non-cliché video concepts tailored to the requested format and category.',
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                ideas: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      title: { type: Type.STRING },
                      hook: { type: Type.STRING },
                      angle: { type: Type.STRING },
                      visualCue: { type: Type.STRING },
                      estimatedDuration: { type: Type.STRING },
                    },
                    required: ['title', 'hook', 'angle', 'visualCue', 'estimatedDuration'],
                  },
                },
              },
              required: ['ideas'],
            },
          },
        }),
      );
      const parsed = JSON.parse((response.text ?? '{"ideas":[]}').trim());
      res.json({ tool, data: parsed });
      return;
    }

    if (tool === 'script') {
      if (!cleanTopic) {
        res.status(400).json({ error: 'Please enter a topic or video idea to write a script.' });
        return;
      }
      const response = await withRetry(() =>
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: `Write a complete, ready-to-record ${cleanType} script about "${cleanTopic}" (Category: ${cleanCategory}, Tone: ${cleanTone}). Include clear spoken lines and concise visual cues.`,
          config: {
            systemInstruction:
              'You are an award-winning educational video scriptwriter. Craft tight, accurate, high-retention scripts with a compelling opening hook, clear intro, structured main explanation, memorable ending, and natural call to action.',
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                format: { type: Type.STRING },
                estimatedRuntime: { type: Type.STRING },
                hook: { type: Type.STRING },
                introduction: { type: Type.STRING },
                mainContent: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      beatTitle: { type: Type.STRING },
                      spokenLine: { type: Type.STRING },
                      visualDirection: { type: Type.STRING },
                    },
                    required: ['beatTitle', 'spokenLine', 'visualDirection'],
                  },
                },
                ending: { type: Type.STRING },
                callToAction: { type: Type.STRING },
              },
              required: ['title', 'format', 'estimatedRuntime', 'hook', 'introduction', 'mainContent', 'ending', 'callToAction'],
            },
          },
        }),
      );
      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json({ tool, data: parsed });
      return;
    }

    if (tool === 'title') {
      if (!cleanTopic) {
        res.status(400).json({ error: 'Please enter a video topic to generate titles.' });
        return;
      }
      const response = await withRetry(() =>
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: `Generate 8 catchy, high-CTR yet honest titles for "${cleanTopic}" (${cleanType}, ${cleanCategory}, tone: ${cleanTone}). Mix curiosity-gap, list/insight, and explainer styles.`,
          config: {
            systemInstruction:
              'You are a YouTube packaging expert. Create sharp, clickable titles under 65 characters where possible, avoiding spammy all-caps.',
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                titles: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      text: { type: Type.STRING },
                      style: { type: Type.STRING },
                      whyItWorks: { type: Type.STRING },
                    },
                    required: ['text', 'style', 'whyItWorks'],
                  },
                },
              },
              required: ['titles'],
            },
          },
        }),
      );
      const parsed = JSON.parse((response.text ?? '{"titles":[]}').trim());
      res.json({ tool, data: parsed });
      return;
    }

    if (tool === 'seo') {
      if (!cleanTopic) {
        res.status(400).json({ error: 'Please enter a video topic for YouTube SEO generation.' });
        return;
      }
      const response = await withRetry(() =>
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: `Create a complete YouTube SEO package for a ${cleanType} video about "${cleanTopic}" in ${cleanCategory}. Include an optimized video description (with summary + timestamps structure), primary and long-tail keywords, hashtags, comma-ready SEO tags, and title suggestions.`,
          config: {
            systemInstruction:
              'You are a YouTube search and discovery specialist. Provide natural, search-aligned metadata without keyword stuffing.',
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                description: { type: Type.STRING },
                keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
                hashtags: { type: Type.ARRAY, items: { type: Type.STRING } },
                seoTags: { type: Type.ARRAY, items: { type: Type.STRING } },
                titleSuggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: ['description', 'keywords', 'hashtags', 'seoTags', 'titleSuggestions'],
            },
          },
        }),
      );
      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json({ tool, data: parsed });
      return;
    }

    if (tool === 'thumbnail') {
      if (!cleanTopic) {
        res.status(400).json({ error: 'Please enter a topic to generate thumbnail concepts.' });
        return;
      }
      const response = await withRetry(() =>
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: `Design 3 distinct, high-contrast thumbnail concepts for a video about "${cleanTopic}" (${cleanCategory}, ${cleanType}). For each concept, specify bold overlay text (max 4 words), primary visual elements, layout composition, and color contrast palette.`,
          config: {
            systemInstruction:
              'You are an editorial art director specializing in YouTube thumbnail psychology and visual hierarchy.',
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                concepts: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      conceptName: { type: Type.STRING },
                      overlayText: { type: Type.STRING },
                      visualElements: { type: Type.ARRAY, items: { type: Type.STRING } },
                      layoutGuide: { type: Type.STRING },
                      colorPalette: { type: Type.STRING },
                      focalPosition: { type: Type.STRING },
                    },
                    required: [
                      'conceptName',
                      'overlayText',
                      'visualElements',
                      'layoutGuide',
                      'colorPalette',
                      'focalPosition',
                    ],
                  },
                },
              },
              required: ['concepts'],
            },
          },
        }),
      );
      const parsed = JSON.parse((response.text ?? '{"concepts":[]}').trim());
      res.json({ tool, data: parsed });
      return;
    }

    if (tool === 'videoPrompt') {
      if (!cleanTopic) {
        res.status(400).json({ error: 'Please enter a scene or concept to generate an AI video prompt.' });
        return;
      }
      const cleanStyle = typeof visualStyle === 'string' && visualStyle.trim() ? visualStyle.trim() : 'Cinematic Documentary';
      const cleanRatio = typeof aspectRatio === 'string' && aspectRatio.trim() ? aspectRatio.trim() : '9:16 Vertical';
      const response = await withRetry(() =>
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: `Create 3 detailed, production-ready AI video generation prompts for "${cleanTopic}". Style: ${cleanStyle}. Target framing: ${cleanRatio}. Specify camera motion, lighting, textures, atmosphere, and pacing.`,
          config: {
            systemInstruction:
              'You are an AI cinematography prompt engineer. Write vivid, concrete visual prompts suitable for modern text-to-video models (Veo, Sora, Runway) without buzzword filler.',
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                prompts: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      sceneLabel: { type: Type.STRING },
                      fullPrompt: { type: Type.STRING },
                      cameraMovement: { type: Type.STRING },
                      lightingAndMood: { type: Type.STRING },
                      durationAndPacing: { type: Type.STRING },
                    },
                    required: [
                      'sceneLabel',
                      'fullPrompt',
                      'cameraMovement',
                      'lightingAndMood',
                      'durationAndPacing',
                    ],
                  },
                },
              },
              required: ['prompts'],
            },
          },
        }),
      );
      const parsed = JSON.parse((response.text ?? '{"prompts":[]}').trim());
      res.json({ tool, data: parsed });
      return;
    }

    res.status(400).json({ error: `Unsupported AI tool: ${tool}` });
  } catch (err) {
    const formatted = formatApiError(err);
    res.status(formatted.status).json({ error: formatted.message });
  }
});

app.post('/api/discover/trending', async (req, res) => {
  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      error:
        'Gemini API key is not configured on the server. Add GEMINI_API_KEY in Settings > Secrets to fetch live Google Search-grounded trending topics.',
    });
    return;
  }

  const focus = typeof req.body?.focus === 'string' && req.body.focus.trim() ? req.body.focus.trim() : 'All';

  try {
    const response = await withRetry(() =>
      ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Use Google Search to identify 6 genuinely trending or widely discussed topics right now in ${focus === 'All' ? 'science, technology, space, nature, history, and educational creator media' : focus} that make compelling educational videos or general knowledge explainers.
Return ONLY valid JSON with this exact structure (no markdown commentary outside JSON):
{
  "topics": [
    {
      "title": "Concise topic headline",
      "category": "One of: Science | Technology | History | Space | Nature | Inventions | World",
      "audienceAngle": "One of: Video Creation | Educational Content | General Knowledge",
      "summary": "2-sentence accurate summary grounded in current search results",
      "details": "3-4 sentence deeper explanation and why creators or learners care right now",
      "creatorHook": "1-sentence opening hook for a short video"
    }
  ]
}`,
        config: {
          tools: [{ googleSearch: {} }],
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      }),
    );

    const parsed = extractJsonFromText<{ topics?: Array<Record<string, string>> }>(response.text ?? '{}', {
      topics: [],
    });

    const rawChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
    const sourceUrls = rawChunks
      .map((c) => c.web)
      .filter((w): w is { uri: string; title?: string } => Boolean(w?.uri))
      .slice(0, 6)
      .map((w) => ({ uri: w.uri, title: w.title || w.uri }));

    const topics = (parsed.topics ?? []).map((t, idx) => ({
      id: `live-trend-${Date.now()}-${idx}`,
      kind: 'trend',
      category: t.category || 'Technology',
      audienceAngle: t.audienceAngle || 'Educational Content',
      title: t.title || 'Trending Discovery',
      summary: t.summary || '',
      details: t.details || t.summary || '',
      creatorHook: t.creatorHook || '',
      sourceLabel: 'Grounded via Google Search',
      sourceUrls,
      readTime: '2 min read',
      isGroundedLive: true,
      createdAt: new Date().toISOString(),
    }));

    if (topics.length === 0) {
      res.status(502).json({
        error: 'Could not parse structured trending topics from search response. Please retry.',
      });
      return;
    }

    res.json({ topics, sourceUrls, fetchedAt: new Date().toISOString() });
  } catch (err) {
    const formatted = formatApiError(err);
    res.status(formatted.status).json({ error: formatted.message });
  }
});

app.post('/api/discover/daily', async (req, res) => {
  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      error:
        'Gemini API key is not configured on the server. Add GEMINI_API_KEY in Settings > Secrets to refresh daily knowledge.',
    });
    return;
  }

  const category = typeof req.body?.category === 'string' && req.body.category.trim() ? req.body.category.trim() : 'Science';

  try {
    const response = await withRetry(() =>
      ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Use Google Search to verify and provide 4 fascinating, accurate knowledge insights or surprising facts in "${category}". Make sure every fact is verifiable and non-obvious.
Return ONLY valid JSON with this exact structure:
{
  "items": [
    {
      "kind": "fact or daily",
      "category": "${category}",
      "title": "Engaging 6-10 word headline",
      "summary": "2-sentence crisp summary",
      "details": "3-4 sentence rich explanation with concrete numbers or context",
      "readTime": "2 min read"
    }
  ]
}`,
        config: {
          tools: [{ googleSearch: {} }],
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      }),
    );

    const parsed = extractJsonFromText<{ items?: Array<Record<string, string>> }>(response.text ?? '{}', {
      items: [],
    });

    const rawChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
    const sourceUrls = rawChunks
      .map((c) => c.web)
      .filter((w): w is { uri: string; title?: string } => Boolean(w?.uri))
      .slice(0, 5)
      .map((w) => ({ uri: w.uri, title: w.title || w.uri }));

    const items = (parsed.items ?? []).map((item, idx) => ({
      id: `live-daily-${Date.now()}-${idx}`,
      kind: item.kind === 'daily' ? 'daily' : 'fact',
      category: item.category || category,
      title: item.title || 'Verified Knowledge Insight',
      summary: item.summary || '',
      details: item.details || item.summary || '',
      sourceLabel: 'Verified via Google Search',
      sourceUrls,
      readTime: item.readTime || '2 min read',
      isGroundedLive: true,
      createdAt: new Date().toISOString(),
    }));

    if (items.length === 0) {
      res.status(502).json({ error: 'Could not parse daily knowledge items. Please try again.' });
      return;
    }

    res.json({ items, sourceUrls, fetchedAt: new Date().toISOString() });
  } catch (err) {
    const formatted = formatApiError(err);
    res.status(formatted.status).json({ error: formatted.message });
  }
});

async function startServer() {
  const httpServer = http.createServer(app);

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`YASHOOB server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
