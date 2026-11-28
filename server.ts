import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface FreelancerCandidate {
  id: string;
  name: string;
  role: string;
  city: string;
  category: string;
  skills: string[];
  baseRateInr: number;
  completionRate: number;
  verifiedAssessments: { skill: string; score: number }[];
  bio: string;
}

interface MatchRequestBody {
  title: string;
  description: string;
  category: string;
  skills: string[];
  budget: number;
  timeline: string;
  freelancers: FreelancerCandidate[];
}

interface GeminiMatchResult {
  matches: {
    id: string;
    matchScore: number;
    recommendedQuote: number;
    reason: string;
  }[];
}

const app = express();
app.use(express.json({ limit: '1mb' }));

app.post('/api/match', async (req, res) => {
  const body = req.body as Partial<MatchRequestBody>;

  if (
    !body ||
    typeof body.title !== 'string' ||
    !body.title.trim() ||
    !Array.isArray(body.freelancers) ||
    body.freelancers.length === 0
  ) {
    res.status(400).json({
      error: 'Invalid project brief payload. Title and freelancer pool are required.',
      code: 'INVALID_REQUEST',
    });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    res.status(503).json({
      error: 'GEMINI_API_KEY is not configured in environment secrets.',
      code: 'GEMINI_KEY_MISSING',
    });
    return;
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const skillsList = Array.isArray(body.skills) ? body.skills : [];
    const clientBudget = typeof body.budget === 'number' && body.budget > 0 ? body.budget : 35000;
    const candidateSummary = body.freelancers.map((f) => ({
      id: f.id,
      name: f.name,
      role: f.role,
      category: f.category,
      skills: f.skills,
      baseRateInr: f.baseRateInr,
      completionRate: f.completionRate,
      verifiedAssessments: f.verifiedAssessments,
      bio: f.bio,
    }));

    const prompt = [
      'You are the C2D (Concept to Delivery) Smart Match Engine.',
      'Evaluate the client project brief against the verified Indian freelancer pool and select STRICTLY the Top 3 best-fit freelancers ranked from #1 to #3.',
      '',
      'Client Project Brief:',
      `- Title: ${body.title.trim()}`,
      `- Category: ${body.category ?? 'Web Development'}`,
      `- Required Skills: ${skillsList.length > 0 ? skillsList.join(', ') : 'General product execution'}`,
      `- Target Budget (INR): ₹${clientBudget}`,
      `- Timeline: ${body.timeline ?? '2 Weeks'}`,
      `- Scope Notes: ${(body.description ?? '').trim() || 'End-to-end milestone delivery with production polish.'}`,
      '',
      'Verified Freelancer Pool (JSON):',
      JSON.stringify(candidateSummary),
      '',
      'Scoring rules:',
      '1. Return exactly 3 unique freelancer IDs from the pool above, ordered best match first (#1, #2, #3).',
      '2. matchScore must be an integer between 76 and 99 reflecting genuine skill, category, and budget alignment.',
      '3. recommendedQuote must be a realistic INR integer near the client budget and freelancer base rate (e.g., rounded to nearest 500).',
      '4. reason must be a crisp, specific 1-sentence explanation citing the freelancer’s verified assessment or past domain fit for this exact brief.',
    ].join('\n');

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        systemInstruction:
          'You are a precision talent-matching engine for an Indian freelance marketplace. Return strictly valid JSON matching the schema with no filler.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            matches: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: {
                    type: Type.STRING,
                    description: 'Exact freelancer id from the provided pool.',
                  },
                  matchScore: {
                    type: Type.INTEGER,
                    description: 'Match percentage score from 76 to 99.',
                  },
                  recommendedQuote: {
                    type: Type.INTEGER,
                    description: 'Tailored milestone quote in INR.',
                  },
                  reason: {
                    type: Type.STRING,
                    description: 'Tailored 1-sentence explanation of why this freelancer fits the brief.',
                  },
                },
                required: ['id', 'matchScore', 'recommendedQuote', 'reason'],
              },
            },
          },
          required: ['matches'],
        },
      },
    });

    const rawText = (response.text ?? '').trim();
    if (!rawText) {
      res.status(502).json({
        error: 'Gemini returned an empty response.',
        code: 'GEMINI_EMPTY_RESPONSE',
      });
      return;
    }

    const parsed = JSON.parse(rawText) as GeminiMatchResult;
    const validIds = new Set(body.freelancers.map((f) => f.id));
    const deduped = (parsed.matches ?? [])
      .filter((m) => m && validIds.has(m.id))
      .filter((m, idx, arr) => arr.findIndex((x) => x.id === m.id) === idx)
      .slice(0, 3);

    if (deduped.length < 3) {
      res.status(502).json({
        error: 'Gemini returned fewer than 3 valid matches.',
        code: 'GEMINI_INCOMPLETE_MATCHES',
      });
      return;
    }

    res.json({
      engine: 'gemini-4-hydrogen',
      matches: deduped.map((m) => ({
        id: m.id,
        matchScore: Math.max(70, Math.min(99, Math.round(m.matchScore))),
        recommendedQuote: Math.max(5000, Math.round(m.recommendedQuote / 500) * 500),
        reason: m.reason.trim(),
      })),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown Gemini API error';
    console.error('[C2D /api/match] Gemini error:', message);
    res.status(502).json({
      error: 'Unable to reach Gemini Smart Match Engine.',
      code: 'GEMINI_UPSTREAM_ERROR',
      details: message,
    });
  }
});

async function startServer() {
  const port = Number(process.env.PORT) || 3000;

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`C2D server running at http://0.0.0.0:${port}`);
  });
}

startServer();
